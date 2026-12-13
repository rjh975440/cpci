"use server";

import { getPayload } from "payload";
import { z } from "zod";

import config from "@payload-config";

export type ContactState = {
  status: "idle" | "error" | "success";
};

const TYPES = ["general", "collection", "partnership", "artist", "visit"] as const;

const schema = z.object({
  name: z.string().trim().min(1),
  email: z.string().trim().email(),
  phone: z.string().trim().optional(),
  type: z.enum(TYPES),
  message: z.string().trim().min(5),
  privacy: z.literal("on"),
});

export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: "error" };
  }
  const data = parsed.data;

  try {
    const payload = await getPayload({ config });
    await payload.create({
      collection: "inquiries",
      data: {
        type: data.type,
        name: data.name,
        email: data.email,
        phone: data.phone || undefined,
        message: data.message,
        sourcePage: "contact",
        status: "new",
      },
      overrideAccess: true,
    });
    return { status: "success" };
  } catch (error) {
    console.error("[contact] failed", error);
    return { status: "error" };
  }
}
