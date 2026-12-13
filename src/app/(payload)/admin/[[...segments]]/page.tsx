import type { Metadata } from "next";
import config from "@payload-config";
import { generatePageMetadata, RootPage } from "@payloadcms/next/views";
import { connection } from "next/server";
import { importMap } from "../importMap";

type Args = {
  params: Promise<{ segments: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] }>;
};

// The admin reads URL params in `generateMetadata`, so it cannot be part of an
// instant (prefetched) navigation tree.
export const instant = false;

export const generateMetadata = ({ params, searchParams }: Args): Promise<Metadata> =>
  generatePageMetadata({ config, params, searchParams });

const Page = async ({ params, searchParams }: Args) => {
  // Payload renders request-scoped values (session, `new Date()`), so the admin
  // must render per request. Without this, cacheComponents tries to prerender
  // the page and fails on the unstable time value.
  await connection();

  return RootPage({ config, params, searchParams, importMap });
};

export default Page;
