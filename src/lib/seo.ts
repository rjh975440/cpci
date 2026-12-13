import type { Metadata } from "next";
import { siteConfig } from "./site";

export function localePath(locale: string, path: string) {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

export function absoluteUrl(locale: string, path: string) {
  return `${siteConfig.url}${localePath(locale, path)}`;
}

export function pageMetadata({
  locale,
  path,
  title,
  description,
  image,
  type = "website",
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const url = absoluteUrl(locale, path);
  const zhPath = `/zh${path === "/" ? "" : path}`;
  const enPath = `/en${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "zh-Hans": `${siteConfig.url}${zhPath}`,
        en: `${siteConfig.url}${enPath}`,
        "x-default": `${siteConfig.url}${zhPath}`,
      },
    },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: siteConfig.name[locale === "en" ? "en" : "zh"],
      locale: locale === "en" ? "en_SG" : "zh_SG",
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export function formatDate(date: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "en" ? "en-SG" : "zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(`${date}T00:00:00Z`));
}

export function formatDateRange(start: string, end: string, locale: string) {
  const formatter = new Intl.DateTimeFormat(locale === "en" ? "en-SG" : "zh-CN", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
  return `${formatter.format(new Date(`${start}T00:00:00Z`))} — ${formatter.format(
    new Date(`${end}T00:00:00Z`),
  )}`;
}

/** Picks the requested locale from a localized record with a zh fallback. */
export function localize<T>(record: Record<"zh" | "en", T>, locale: string): T {
  return record[locale === "en" ? "en" : "zh"];
}
