import path from "path";
import { fileURLToPath } from "url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import { en } from "payload/i18n/en";
import { zh } from "payload/i18n/zh";
import sharp from "sharp";

import { Artists } from "./src/collections/Artists";
import { Artworks } from "./src/collections/Artworks";
import { ClassSessions } from "./src/collections/ClassSessions";
import { Courses } from "./src/collections/Courses";
import { Enrollments } from "./src/collections/Enrollments";
import { Exhibitions } from "./src/collections/Exhibitions";
import { Inquiries } from "./src/collections/Inquiries";
import { Media } from "./src/collections/Media";
import { News } from "./src/collections/News";
import { Users } from "./src/collections/Users";
import { VirtualTours } from "./src/collections/VirtualTours";
import { AboutPage } from "./src/globals/AboutPage";
import { SiteSettings } from "./src/globals/SiteSettings";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL ?? "http://localhost:3000";

export default buildConfig({
  admin: {
    user: Users.slug,
    // custom.scss reskins the light theme with the gallery's warm palette.
    // Pinning the theme keeps that styling consistent; following the OS dark
    // mode produced unreadable low-contrast text.
    theme: "light",
    // Gravatar is unreachable from mainland China and every admin load waited
    // for a network timeout. Render a local placeholder instead.
    avatar: "default",
    importMap: {
      baseDir: path.resolve(dirname, "src/app/(payload)"),
    },
    meta: {
      titleSuffix: " · 新加坡书画院",
    },
  },
  collections: [
    Artworks,
    Artists,
    Courses,
    ClassSessions,
    Enrollments,
    News,
    Exhibitions,
    VirtualTours,
    Inquiries,
    Media,
    Users,
  ],
  globals: [SiteSettings, AboutPage],
  i18n: {
    supportedLanguages: { zh, en },
    fallbackLanguage: "zh",
  },
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET ?? "ccpi-insecure-development-secret",
  typescript: {
    outputFile: path.resolve(dirname, "src/payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI ?? "",
      // Static generation fans out across many build workers, so keep each
      // worker's pool small there. At runtime a single server needs enough
      // connections for concurrent admin saves and page regeneration.
      max: process.env.NEXT_PHASE === "phase-production-build" ? 2 : 10,
    },
  }),
  localization: {
    locales: [
      { label: "中文", code: "zh" },
      { label: "English", code: "en" },
    ],
    defaultLocale: "zh",
    fallback: true,
  },
  sharp,
  cors: [serverUrl],
  csrf: [serverUrl],
  onInit: async (payload) => {
    if (process.env.SEED_ON_INIT === "true") {
      const { runSeed } = await import("./src/lib/seed");
      await runSeed(payload);
    }
  },
});
