import { NextResponse } from "next/server";
import config from "@payload-config";
import { getPayload } from "payload";

import { runSeed } from "@/lib/seed";

export async function POST() {
  if (process.env.SEED_ON_INIT !== "true") {
    return NextResponse.json({ error: "Seeding is disabled." }, { status: 403 });
  }

  const payload = await getPayload({ config });
  await runSeed(payload);

  return NextResponse.json({ ok: true });
}
