"use server";

import { revalidateTag } from "next/cache";
import { getPayload } from "payload";
import { z } from "zod";

import config from "@payload-config";
import { CMS_TAG } from "@/lib/cache-tags";

export type EnrollState = {
  status: "idle" | "error" | "success";
  message?: string;
};

const LEVELS = ["none", "beginner", "intermediate", "advanced"] as const;

const schema = z.object({
  name: z.string().trim().min(1),
  age: z.string().trim().min(1),
  level: z.enum(LEVELS),
  contact: z.string().trim().min(1),
  phone: z.string().trim().min(6),
  email: z.string().trim().email().or(z.literal("")),
  sessionId: z.string().trim().regex(/^\d+$/),
  type: z.enum(["formal", "trial"]),
  note: z.string().optional(),
  privacy: z.literal("on"),
});

export async function submitEnrollment(
  _previous: EnrollState,
  formData: FormData,
): Promise<EnrollState> {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: "error", message: "invalid" };
  }
  const data = parsed.data;

  const payload = await getPayload({ config });

  try {
    const session = await payload.findByID({
      collection: "class-sessions",
      id: Number(data.sessionId),
      depth: 0,
      overrideAccess: true,
    });

    if (!session || session.status === "closed") {
      return { status: "error", message: "closed" };
    }

    const enrolled = Number(session.enrolled ?? 0);
    if (session.status === "full" || enrolled >= session.capacity) {
      return { status: "error", message: "full" };
    }

    // Reserve the seat with a single atomic statement. Reading `enrolled` and
    // writing `enrolled + 1` in separate steps lets two concurrent requests
    // both see the same count and oversell the session.
    const seat = await payload.db.pool.query(
      `UPDATE class_sessions
          SET enrolled = enrolled + 1,
              status = CASE
                WHEN enrolled + 1 >= capacity THEN 'full'::enum_class_sessions_status
                ELSE status
              END
        WHERE id = $1
          AND status::text = 'open'
          AND enrolled < capacity
        RETURNING enrolled`,
      [Number(data.sessionId)],
    );

    if (!seat.rowCount) {
      return { status: "error", message: "full" };
    }

    try {
      await payload.create({
        collection: "enrollments",
        data: {
          session: Number(data.sessionId),
          studentName: data.name,
          age: data.age,
          experience: data.level,
          contactName: data.contact,
          phone: data.phone,
          email: data.email || undefined,
          type: data.type,
          notes: data.note || undefined,
          privacyConsentAt: new Date().toISOString(),
          status: "new",
        },
        overrideAccess: true,
      });
    } catch (error) {
      // Give the seat back so a failed enrollment cannot permanently consume it.
      await payload.db.pool.query(
        `UPDATE class_sessions
            SET enrolled = GREATEST(enrolled - 1, 0),
                status = CASE
                  WHEN status::text = 'full' THEN 'open'::enum_class_sessions_status
                  ELSE status
                END
          WHERE id = $1`,
        [Number(data.sessionId)],
      );
      throw error;
    }

    revalidateTag(CMS_TAG, "max");
    return { status: "success" };
  } catch (error) {
    console.error("[enrolment] failed", error);
    return { status: "error", message: "server" };
  }
}
