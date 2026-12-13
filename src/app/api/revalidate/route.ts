import { revalidatePath, revalidateTag } from "next/cache";

import { CMS_TAG } from "@/lib/cache-tags";

/**
 * Publish webhook. Payload hooks POST here instead of calling
 * `revalidateTag` directly: hooks run inside the database transaction, and
 * invalidating static pages from there deadlocks the admin request.
 *
 * Both the data tag and the route cache are invalidated: `revalidateTag`
 * refreshes the `use cache` snapshot, while `revalidatePath` forces the
 * statically generated pages that embed it to be rendered again.
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET ?? process.env.PAYLOAD_SECRET;
  const provided =
    request.headers.get("x-revalidate-secret") ??
    new URL(request.url).searchParams.get("secret");

  if (!secret || provided !== secret) {
    return Response.json({ revalidated: false }, { status: 401 });
  }

  revalidateTag(CMS_TAG, "max");
  revalidatePath("/", "layout");

  console.log(`[revalidate] published content invalidated at ${new Date().toISOString()}`);

  return Response.json({ revalidated: true, now: Date.now() });
}
