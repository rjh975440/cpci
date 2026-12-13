/* eslint-disable @typescript-eslint/no-explicit-any */
import { cacheLife, cacheTag } from "next/cache";
import { getPayload } from "payload";

import config from "@payload-config";

import { CMS_TAG } from "./cache-tags";
import { aboutContent } from "./data/about";
import { siteConfig } from "./site";
import type {
  Artist,
  Artwork,
  ClassSession,
  Course,
  Exhibition,
  L,
  NewsPost,
  TourScene,
  VirtualTour,
} from "./types";

export interface SectionText {
  title: L;
  description: L;
}

export type SiteInfo = typeof siteConfig & {
  description: L;
  /** Section banner images uploaded in the admin; empty when not configured. */
  banners: Record<string, string>;
  /** Editable section titles/descriptions; absent keys fall back to i18n copy. */
  sectionTexts: Record<string, SectionText>;
};

export interface AboutContent {
  intro: L;
  history: { zh: string[]; en: string[] };
  milestones: { year: string; zh: string; en: string }[];
  structure: { role: L; name: L }[];
  honors: { zh: string[]; en: string[] };
  partners: L[];
  venuePrompts: string[];
}

export interface CmsSnapshot {
  artworks: Artwork[];
  artists: Artist[];
  courses: Course[];
  news: NewsPost[];
  exhibitions: Exhibition[];
  tours: VirtualTour[];
  site: SiteInfo;
  about: AboutContent;
}

type Doc = Record<string, any>;

const relationId = (value: any): string | undefined => {
  if (value === null || value === undefined) return undefined;
  return String(typeof value === "object" ? value.id : value);
};

const localized = (value: any, fallback = ""): L => {
  if (typeof value === "string") return { zh: value, en: value };
  const zh = value?.zh ?? value?.en ?? fallback;
  const en = value?.en ?? value?.zh ?? fallback;
  return { zh, en };
};

const localizedOr = (value: any, fallback: L): L => {
  if (typeof value === "string") return value ? { zh: value, en: value } : fallback;
  if (!value?.zh && !value?.en) return fallback;
  return localized(value);
};

const day = (value: any): string => (typeof value === "string" ? value.slice(0, 10) : "");

/** Localized arrays are returned as `{ zh: [...], en: [...] }` with `locale: "all"`. */
const fromPairs = <T extends Record<string, any>>(value: any): { zh: T; en: T }[] => {
  const zhItems: T[] = Array.isArray(value?.zh) ? value.zh : Array.isArray(value) ? value : [];
  const enItems: T[] = Array.isArray(value?.en) ? value.en : [];
  return Array.from({ length: Math.max(zhItems.length, enItems.length) }, (_, index) => ({
    zh: (zhItems[index] ?? enItems[index] ?? {}) as T,
    en: (enItems[index] ?? zhItems[index] ?? {}) as T,
  }));
};

const pairText = (pair: { zh: any; en: any }, key: string): L => ({
  zh: pair.zh?.[key] ?? pair.en?.[key] ?? "",
  en: pair.en?.[key] ?? pair.zh?.[key] ?? "",
});

const richLines = (value: any): string[] => {
  const root = value?.root ?? value;
  if (!root || !Array.isArray(root.children)) return [];
  return root.children
    .map((node: any) => (node?.children ?? []).map((child: any) => child?.text ?? "").join(""))
    .map((line: string) => line.trim())
    .filter(Boolean);
};

const paragraphs = (value: any, fallback: L): L[] => {
  const zh = richLines(value?.zh ?? value);
  const en = richLines(value?.en ?? value);
  const total = Math.max(zh.length, en.length);
  if (total === 0) return fallback.zh || fallback.en ? [fallback] : [];
  return Array.from({ length: total }, (_, index) => ({
    zh: zh[index] ?? en[index] ?? "",
    en: en[index] ?? zh[index] ?? "",
  }));
};

const mapArtist = (doc: Doc): Artist => ({
  slug: doc.slug,
  name: localized(doc.name),
  title: localized(doc.title),
  based: localized(doc.based),
  born: doc.born ?? "",
  portraitPrompt: doc.portraitPrompt ?? "",
  bio: localized(doc.bio),
  resume: fromPairs(doc.resume).map((pair) => pairText(pair, "line")),
  style: localized(doc.style),
  honors: fromPairs(doc.honors).map((pair) => pairText(pair, "line")),
});

const mapSession = (doc: Doc): ClassSession => ({
  id: String(doc.id),
  name: localized(doc.name),
  start: day(doc.startDate),
  end: day(doc.endDate),
  time: localized(doc.time),
  venue: localized(doc.venue),
  capacity: Number(doc.capacity ?? 0),
  enrolled: Number(doc.enrolled ?? 0),
  fee: doc.fee ?? "",
  deadline: day(doc.deadline),
  status: doc.status ?? "open",
});

const mapSite = (settings: Doc, mediaById: Map<string, string>): SiteInfo => {
  const contact = settings?.contact ?? {};
  const social: Array<{ label?: string; url?: string }> = settings?.social ?? [];
  const findUrl = (needle: string) =>
    social.find((item) => (item.label ?? "").toLowerCase().includes(needle))?.url;

  const banners: Record<string, string> = {};
  const bannerDocs: Doc = settings?.banners ?? {};
  for (const [key, value] of Object.entries(bannerDocs)) {
    const url = mediaById.get(relationId(value) ?? "");
    if (url) banners[key] = url;
  }

  const sectionTexts: Record<string, SectionText> = {};
  const textDocs: Doc = settings?.sectionTexts ?? {};
  for (const [key, value] of Object.entries(textDocs)) {
    if (!value || typeof value !== "object") continue;
    const entry = value as Doc;
    const title = localized(entry.title);
    const description = localized(entry.description);
    if (title.zh || title.en || description.zh || description.en) {
      sectionTexts[key] = { title, description };
    }
  }

  return {
    ...siteConfig,
    name: localizedOr(settings?.siteName, siteConfig.name),
    slogan: localizedOr(settings?.tagline, siteConfig.slogan),
    description: localizedOr(settings?.description, { zh: "", en: "" }),
    founded: settings?.foundedYear || siteConfig.founded,
    address: localizedOr(contact.address, siteConfig.address),
    phone: contact.phone || siteConfig.phone,
    email: contact.email || siteConfig.email,
    hours: localizedOr(contact.hours, siteConfig.hours),
    social: {
      instagram: findUrl("instagram") ?? siteConfig.social.instagram,
      facebook: findUrl("facebook") ?? siteConfig.social.facebook,
      wechat:
        social.find((item) => (item.label ?? "").toLowerCase().includes("wechat"))?.url ??
        siteConfig.social.wechat,
      googleMaps: findUrl("map") ?? siteConfig.social.googleMaps,
    },
    banners,
    sectionTexts,
  };
};

const mapAbout = (global: Doc): AboutContent => {
  const history: L[] = fromPairs(global?.history).map((pair) => pairText(pair, "text"));
  const milestones = fromPairs(global?.milestones).map((pair) => ({
    year: String(pair.zh.year ?? pair.en.year ?? ""),
    ...pairText(pair, "text"),
  }));
  const structure = fromPairs(global?.structure).map((pair) => ({
    role: pairText(pair, "role"),
    name: pairText(pair, "name"),
  }));
  const honors: L[] = fromPairs(global?.honors).map((pair) => pairText(pair, "text"));
  const partners = fromPairs(global?.partners).map((pair) => pairText(pair, "name"));
  const venuePrompts = (global?.venuePrompts ?? [])
    .map((item: any) => item.prompt)
    .filter(Boolean);

  return {
    intro: localizedOr(global?.intro, aboutContent.intro),
    history:
      history.length > 0
        ? { zh: history.map((item) => item.zh), en: history.map((item) => item.en) }
        : aboutContent.history,
    milestones: milestones.length > 0 ? milestones : aboutContent.milestones,
    structure: structure.length > 0 ? structure : aboutContent.structure,
    honors:
      honors.length > 0
        ? { zh: honors.map((item) => item.zh), en: honors.map((item) => item.en) }
        : aboutContent.honors,
    partners: partners.length > 0 ? partners : aboutContent.partners,
    venuePrompts: venuePrompts.length > 0 ? venuePrompts : aboutContent.venuePrompts,
  };
};

async function loadSnapshot(): Promise<CmsSnapshot> {
  const payload = await getPayload({ config });
  const published = { status: { equals: "published" } };

  const [artistResult, artworkResult, courseResult, sessionResult, newsResult, exhibitionResult, tourResult, mediaResult, settings, aboutPage] =
    await Promise.all([
      payload.find({ collection: "artists", locale: "all", depth: 0, pagination: false, sort: "id", overrideAccess: true }),
      payload.find({ collection: "artworks", locale: "all", depth: 0, pagination: false, sort: "id", where: published, overrideAccess: true }),
      payload.find({ collection: "courses", locale: "all", depth: 0, pagination: false, sort: "id", where: published, overrideAccess: true }),
      payload.find({ collection: "class-sessions", locale: "all", depth: 0, pagination: false, sort: "id", overrideAccess: true }),
      payload.find({ collection: "news", locale: "all", depth: 0, pagination: false, sort: "id", where: published, overrideAccess: true }),
      payload.find({ collection: "exhibitions", locale: "all", depth: 0, pagination: false, sort: "id", overrideAccess: true }),
      payload.find({ collection: "virtual-tours", locale: "all", depth: 0, pagination: false, sort: "id", overrideAccess: true }),
      payload.find({ collection: "media", locale: "all", depth: 0, pagination: false, sort: "id", overrideAccess: true }),
      payload.findGlobal({ slug: "site-settings", locale: "all", depth: 0, overrideAccess: true }),
      payload.findGlobal({ slug: "about-page", locale: "all", depth: 0, overrideAccess: true }),
    ]);

  const mediaById = new Map<string, string>();
  mediaResult.docs.forEach((doc) => {
    if (doc.url) mediaById.set(String(doc.id), doc.url);
  });

  const artists = artistResult.docs.map((doc) => mapArtist(doc));
  const artistByDocId = new Map<string, Artist>();
  artistResult.docs.forEach((doc, index) => artistByDocId.set(String(doc.id), artists[index]));

  const artworks = artworkResult.docs.map((doc) => ({
    slug: doc.slug,
    title: localized(doc.title),
    artistSlug: artistByDocId.get(relationId(doc.artist) ?? "")?.slug ?? "",
    category: doc.category,
    era: doc.era,
    grade: doc.grade,
    year: doc.year ?? "",
    medium: localized(doc.medium),
    dimensions: doc.dimensions ?? "",
    accession: doc.accession ?? "",
    summary: localized(doc.summary),
    appreciation: localized(doc.appreciation),
    provenance: localized(doc.provenance),
    tags: fromPairs(doc.tags).map((pair) => pairText(pair, "label")),
    imagePrompt: doc.imagePrompt ?? "",
    image: mediaById.get(relationId(doc.image) ?? "") ?? "",
    featured: Boolean(doc.featured),
    onView: Boolean(doc.onView),
  })) satisfies Artwork[];

  const artworkByDocId = new Map<string, Artwork>();
  artworkResult.docs.forEach((doc, index) => artworkByDocId.set(String(doc.id), artworks[index]));

  const sessionsByCourse = new Map<string, Doc[]>();
  for (const doc of sessionResult.docs) {
    const courseId = relationId(doc.course);
    if (!courseId) continue;
    const list = sessionsByCourse.get(courseId) ?? [];
    list.push(doc);
    sessionsByCourse.set(courseId, list);
  }

  const courses = courseResult.docs.map((doc) => ({
    slug: doc.slug,
    name: localized(doc.name),
    subject: doc.subject,
    audience: doc.audience,
    format: doc.format,
    summary: localized(doc.summary),
    goals: fromPairs(doc.goals).map((pair) => pairText(pair, "text")),
    outline: fromPairs(doc.outline).map((pair) => ({
      title: pairText(pair, "title"),
      desc: pairText(pair, "desc"),
    })),
    teacherSlug: artistByDocId.get(relationId(doc.teacher) ?? "")?.slug ?? "",
    tuition: doc.tuition ?? "",
    materials: localized(doc.materials),
    faq: fromPairs(doc.faq).map((pair) => ({
      q: pairText(pair, "q"),
      a: pairText(pair, "a"),
    })),
    imagePrompt: doc.imagePrompt ?? "",
    image: mediaById.get(relationId(doc.image) ?? "") ?? "",
    sessions: (sessionsByCourse.get(String(doc.id)) ?? [])
      .map((session) => mapSession(session))
      .sort((a, b) => a.start.localeCompare(b.start)),
  })) satisfies Course[];

  const news = newsResult.docs.map((doc) => {
    const excerpt = localized(doc.excerpt);
    return {
      slug: doc.slug,
      title: localized(doc.title),
      category: doc.category,
      date: day(doc.publishedAt),
      author: localized(doc.author),
      excerpt,
      body: paragraphs(doc.body, excerpt),
      coverPrompt: doc.coverPrompt ?? "",
    };
  }) satisfies NewsPost[];

  const exhibitions = exhibitionResult.docs.map((doc) => ({
    slug: doc.slug,
    title: localized(doc.title),
    type: doc.type,
    start: day(doc.startDate),
    end: day(doc.endDate),
    venue: localized(doc.venue),
    intro: localized(doc.intro),
    posterPrompt: doc.posterPrompt ?? "",
    artworkSlugs: (doc.artworks ?? [])
      .map((relation: any) => artworkByDocId.get(relationId(relation) ?? "")?.slug)
      .filter((slug: string | undefined): slug is string => Boolean(slug)),
  })) satisfies Exhibition[];

  const tours = tourResult.docs.map((doc) => ({
    slug: doc.slug,
    name: localized(doc.name),
    coverPrompt: doc.coverPrompt ?? "",
    cover: mediaById.get(relationId(doc.cover) ?? "") ?? "",
    scenes: fromPairs(doc.scenes).map((pair) => ({
      id: pair.zh.sceneId ?? pair.en.sceneId ?? "",
      name: pairText(pair, "name"),
      imagePrompt: pair.zh.imagePrompt ?? pair.en.imagePrompt ?? "",
      panorama: mediaById.get(relationId(pair.zh.panorama ?? pair.en.panorama) ?? "") ?? "",
      hotspots: (pair.zh.hotspots ?? pair.en.hotspots ?? []).flatMap((hotspot: any) => {
        const artwork = artworkByDocId.get(relationId(hotspot.artwork) ?? "");
        if (!artwork) return [];
        return [
          {
            artworkSlug: artwork.slug,
            yaw: Number(hotspot.yaw ?? 0),
            pitch: Number(hotspot.pitch ?? 0),
          },
        ];
      }),
    })) satisfies TourScene[],
  })) satisfies VirtualTour[];

  return {
    artworks,
    artists,
    courses,
    news,
    exhibitions,
    tours,
    site: mapSite(settings as Doc, mediaById),
    about: mapAbout(aboutPage as Doc),
  };
}

/**
 * Static, tag-invalidated snapshot of all public content.
 * Pages generated at build time read this cache; publishing in the admin
 * triggers `revalidateTag(CMS_TAG)` so the next request rebuilds the pages.
 */
export async function getCms(): Promise<CmsSnapshot> {
  "use cache";
  cacheTag(CMS_TAG);
  cacheLife("max");
  return loadSnapshot();
}
