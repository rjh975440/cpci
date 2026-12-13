/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Payload } from "payload";

import { aboutContent } from "./data/about";
import { artists } from "./data/artists";
import { artworks } from "./data/artworks";
import { courses } from "./data/courses";
import { exhibitions } from "./data/exhibitions";
import { news } from "./data/news";
import { tours } from "./data/tours";
import { siteConfig } from "./site";

let payload: Payload;

const log = (message: string) => console.log(`[seed] ${message}`);

const day = (value: string) => `${value}T00:00:00.000Z`;

async function upsertLocalized(
  collection: any,
  slug: string,
  zh: Record<string, unknown>,
  en: Record<string, unknown>,
) {
  const found = await payload.find({
    collection,
    where: { slug: { equals: slug } },
    limit: 1,
    pagination: false,
    locale: "zh",
    overrideAccess: true,
  });

  let id: number | string;
  if (found.docs.length > 0) {
    id = (found.docs[0] as { id: number | string }).id;
    await payload.update({ collection, id, data: zh as any, locale: "zh", overrideAccess: true });
  } else {
    const created = await payload.create({ collection, data: zh as any, locale: "zh", overrideAccess: true });
    id = created.id;
  }
  await payload.update({ collection, id, data: en as any, locale: "en", overrideAccess: true });
  return id;
}

const paragraphs = (lines: string[]) => ({
  root: {
    type: "root",
    format: "" as const,
    indent: 0,
    version: 1,
    direction: null,
    children: lines.map((text) => ({
      type: "paragraph",
      format: "" as const,
      indent: 0,
      version: 1,
      direction: null,
      textFormat: 0,
      children: [
        { type: "text", text, format: 0, detail: 0, mode: "normal", style: "", version: 1 },
      ],
    })),
  },
});

async function seedAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL ?? "admin@ccpi.com.sg";
  const password = process.env.SEED_ADMIN_PASSWORD ?? "CcpiAdmin2026!";
  const found = await payload.find({
    collection: "users",
    where: { email: { equals: email } },
    limit: 1,
    pagination: false,
    overrideAccess: true,
  });
  if (found.docs.length === 0) {
    await payload.create({
      collection: "users",
      data: { email, password, name: "院务管理员", role: "admin" },
      overrideAccess: true,
    });
    log(`admin created: ${email}`);
  } else {
    log(`admin exists: ${email}`);
  }
}

async function seedArtists() {
  const ids = new Map<string, number | string>();
  for (const artist of artists) {
    const id = await upsertLocalized(
      "artists",
      artist.slug,
      {
        name: artist.name.zh,
        slug: artist.slug,
        title: artist.title.zh,
        based: artist.based.zh,
        born: artist.born,
        portraitPrompt: artist.portraitPrompt,
        bio: artist.bio.zh,
        resume: artist.resume.map((line) => ({ line: line.zh })),
        style: artist.style.zh,
        honors: artist.honors.map((line) => ({ line: line.zh })),
      },
      {
        name: artist.name.en,
        title: artist.title.en,
        based: artist.based.en,
        bio: artist.bio.en,
        resume: artist.resume.map((line) => ({ line: line.en })),
        style: artist.style.en,
        honors: artist.honors.map((line) => ({ line: line.en })),
      },
    );
    ids.set(artist.slug, id);
  }
  log(`artists: ${ids.size}`);
  return ids;
}

async function seedArtworks(artistIds: Map<string, number | string>) {
  const ids = new Map<string, number | string>();
  for (const artwork of artworks) {
    const id = await upsertLocalized(
      "artworks",
      artwork.slug,
      {
        title: artwork.title.zh,
        slug: artwork.slug,
        artist: artistIds.get(artwork.artistSlug),
        category: artwork.category,
        era: artwork.era,
        grade: artwork.grade,
        year: artwork.year,
        medium: artwork.medium.zh,
        dimensions: artwork.dimensions,
        accession: artwork.accession,
        summary: artwork.summary.zh,
        appreciation: artwork.appreciation.zh,
        provenance: artwork.provenance.zh,
        tags: artwork.tags.map((tag) => ({ label: tag.zh })),
        imagePrompt: artwork.imagePrompt,
        featured: artwork.featured ?? false,
        onView: artwork.onView ?? false,
        status: "published",
      },
      {
        title: artwork.title.en,
        medium: artwork.medium.en,
        summary: artwork.summary.en,
        appreciation: artwork.appreciation.en,
        provenance: artwork.provenance.en,
        tags: artwork.tags.map((tag) => ({ label: tag.en })),
      },
    );
    ids.set(artwork.slug, id);
  }
  log(`artworks: ${ids.size}`);
  return ids;
}

async function seedCourses(artistIds: Map<string, number | string>) {
  const ids = new Map<string, number | string>();
  for (const course of courses) {
    const id = await upsertLocalized(
      "courses",
      course.slug,
      {
        name: course.name.zh,
        slug: course.slug,
        subject: course.subject,
        audience: course.audience,
        format: course.format,
        summary: course.summary.zh,
        goals: course.goals.map((goal) => ({ text: goal.zh })),
        outline: course.outline.map((item) => ({ title: item.title.zh, desc: item.desc.zh })),
        teacher: artistIds.get(course.teacherSlug),
        tuition: course.tuition,
        materials: course.materials.zh,
        faq: course.faq.map((item) => ({ q: item.q.zh, a: item.a.zh })),
        imagePrompt: course.imagePrompt,
        status: "published",
      },
      {
        name: course.name.en,
        summary: course.summary.en,
        goals: course.goals.map((goal) => ({ text: goal.en })),
        outline: course.outline.map((item) => ({ title: item.title.en, desc: item.desc.en })),
        materials: course.materials.en,
        faq: course.faq.map((item) => ({ q: item.q.en, a: item.a.en })),
      },
    );
    ids.set(course.slug, id);

    for (const session of course.sessions) {
      const existing = await payload.find({
        collection: "class-sessions",
        where: {
          and: [{ course: { equals: id } }, { startDate: { equals: day(session.start) } }],
        },
        limit: 1,
        pagination: false,
        locale: "zh",
        overrideAccess: true,
      });

      const zhData = {
        course: id,
        name: session.name.zh,
        startDate: day(session.start),
        endDate: day(session.end),
        time: session.time.zh,
        venue: session.venue.zh,
        capacity: session.capacity,
        enrolled: session.enrolled,
        fee: session.fee,
        deadline: day(session.deadline),
        status: session.status,
      };
      const enData = { name: session.name.en, time: session.time.en, venue: session.venue.en };

      let sessionId: number | string;
      if (existing.docs.length > 0) {
        sessionId = (existing.docs[0] as { id: number | string }).id;
        await payload.update({
          collection: "class-sessions",
          id: sessionId,
          data: zhData as any,
          locale: "zh",
          overrideAccess: true,
        });
      } else {
        const created = await payload.create({
          collection: "class-sessions",
          data: zhData as any,
          locale: "zh",
          overrideAccess: true,
        });
        sessionId = created.id;
      }
      await payload.update({
        collection: "class-sessions",
        id: sessionId,
        data: enData as any,
        locale: "en",
        overrideAccess: true,
      });
    }
  }
  log(`courses: ${ids.size}`);
  return ids;
}

async function seedNews() {
  for (const post of news) {
    await upsertLocalized(
      "news",
      post.slug,
      {
        title: post.title.zh,
        slug: post.slug,
        category: post.category,
        publishedAt: day(post.date),
        author: post.author.zh,
        excerpt: post.excerpt.zh,
        body: paragraphs(post.body.map((paragraph) => paragraph.zh)),
        coverPrompt: post.coverPrompt,
        status: "published",
      },
      {
        title: post.title.en,
        author: post.author.en,
        excerpt: post.excerpt.en,
        body: paragraphs(post.body.map((paragraph) => paragraph.en)),
      },
    );
  }
  log(`news: ${news.length}`);
}

async function seedExhibitions(artworkIds: Map<string, number | string>) {
  for (const exhibition of exhibitions) {
    await upsertLocalized(
      "exhibitions",
      exhibition.slug,
      {
        title: exhibition.title.zh,
        slug: exhibition.slug,
        type: exhibition.type,
        startDate: day(exhibition.start),
        endDate: day(exhibition.end),
        venue: exhibition.venue.zh,
        intro: exhibition.intro.zh,
        posterPrompt: exhibition.posterPrompt,
        artworks: exhibition.artworkSlugs
          .map((slug) => artworkIds.get(slug))
          .filter((id): id is number | string => id !== undefined),
      },
      {
        title: exhibition.title.en,
        venue: exhibition.venue.en,
        intro: exhibition.intro.en,
      },
    );
  }
  log(`exhibitions: ${exhibitions.length}`);
}

async function seedTours(artworkIds: Map<string, number | string>) {
  for (const tour of tours) {
    await upsertLocalized(
      "virtual-tours",
      tour.slug,
      {
        name: tour.name.zh,
        slug: tour.slug,
        coverPrompt: tour.coverPrompt,
        scenes: tour.scenes.map((scene) => ({
          sceneId: scene.id,
          name: scene.name.zh,
          imagePrompt: scene.imagePrompt,
          hotspots: scene.hotspots
            .map((hotspot) => ({
              artwork: artworkIds.get(hotspot.artworkSlug),
              yaw: hotspot.yaw,
              pitch: hotspot.pitch,
            }))
            .filter((hotspot) => hotspot.artwork !== undefined),
        })),
      },
      {
        name: tour.name.en,
        scenes: tour.scenes.map((scene) => ({
          sceneId: scene.id,
          name: scene.name.en,
          hotspots: scene.hotspots
            .map((hotspot) => ({
              artwork: artworkIds.get(hotspot.artworkSlug),
              yaw: hotspot.yaw,
              pitch: hotspot.pitch,
            }))
            .filter((hotspot) => hotspot.artwork !== undefined),
        })),
      },
    );
  }
  log(`virtual tours: ${tours.length}`);
}

async function seedGlobals() {
  await payload.updateGlobal({
    slug: "site-settings",
    locale: "zh",
    data: {
      siteName: siteConfig.name.zh,
      tagline: siteConfig.slogan.zh,
      description: aboutContent.intro.zh,
      foundedYear: siteConfig.founded,
      contact: {
        phone: siteConfig.phone,
        email: siteConfig.email,
        address: siteConfig.address.zh,
        hours: siteConfig.hours.zh,
      },
      social: [
        { label: "Instagram", url: siteConfig.social.instagram },
        { label: "Facebook", url: siteConfig.social.facebook },
        { label: "WeChat", url: siteConfig.social.wechat },
        { label: "Google Maps", url: siteConfig.social.googleMaps },
      ],
      seo: { title: siteConfig.name.zh, description: aboutContent.intro.zh },
    },
    overrideAccess: true,
  });
  await payload.updateGlobal({
    slug: "site-settings",
    locale: "en",
    data: {
      siteName: siteConfig.name.en,
      tagline: siteConfig.slogan.en,
      description: aboutContent.intro.en,
      contact: {
        address: siteConfig.address.en,
        hours: siteConfig.hours.en,
      },
      seo: { title: siteConfig.name.en, description: aboutContent.intro.en },
    },
    overrideAccess: true,
  });

  await payload.updateGlobal({
    slug: "about-page",
    locale: "zh",
    data: {
      intro: aboutContent.intro.zh,
      history: aboutContent.history.zh.map((text) => ({ text })),
      milestones: aboutContent.milestones.map((item) => ({ year: item.year, text: item.zh })),
      structure: aboutContent.structure.map((item) => ({ role: item.role.zh, name: item.name.zh })),
      honors: aboutContent.honors.zh.map((text) => ({ text })),
      partners: aboutContent.partners.map((item) => ({ name: item.zh })),
      venuePrompts: aboutContent.venuePrompts.map((prompt) => ({ prompt })),
    },
    overrideAccess: true,
  });
  await payload.updateGlobal({
    slug: "about-page",
    locale: "en",
    data: {
      intro: aboutContent.intro.en,
      history: aboutContent.history.en.map((text) => ({ text })),
      milestones: aboutContent.milestones.map((item) => ({ year: item.year, text: item.en })),
      structure: aboutContent.structure.map((item) => ({ role: item.role.en, name: item.name.en })),
      honors: aboutContent.honors.en.map((text) => ({ text })),
      partners: aboutContent.partners.map((item) => ({ name: item.en })),
    },
    overrideAccess: true,
  });

  log("globals updated");
}

export async function runSeed(instance: Payload) {
  payload = instance;

  await seedAdmin();
  const artistIds = await seedArtists();
  const artworkIds = await seedArtworks(artistIds);
  await seedCourses(artistIds);
  await seedNews();
  await seedExhibitions(artworkIds);
  await seedTours(artworkIds);
  await seedGlobals();

  log("done");
}
