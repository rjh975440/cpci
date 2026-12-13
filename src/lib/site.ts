import type { L } from "./types";

export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ccpi.com.sg",
  domain: "ccpi.com.sg",
  name: {
    zh: "新加坡书画院",
    en: "Singapore Academy of Chinese Painting & Calligraphy",
  } satisfies L,
  shortName: { zh: "书画院", en: "The Academy" } satisfies L,
  slogan: { zh: "东方墨韵 · 南洋传承", en: "Eastern Ink, Nanyang Legacy" } satisfies L,
  founded: "1998",
  address: {
    zh: "21 Tanjong Pagar Road, #03-01, Singapore 088444",
    en: "21 Tanjong Pagar Road, #03-01, Singapore 088444",
  } satisfies L,
  phone: "+65 6222 0188",
  email: "hello@ccpi.com.sg",
  hours: {
    zh: "周二至周日 10:00 – 18:00（周一闭馆）",
    en: "Tue – Sun, 10:00 – 18:00 (closed Mondays)",
  } satisfies L,
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    wechat: "CCPI-SG",
    googleMaps: "https://maps.google.com/?q=21+Tanjong+Pagar+Road+Singapore",
  },
};

export const mainNav = [
  { key: "collection", href: "/collection" },
  { key: "artists", href: "/artists" },
  { key: "courses", href: "/courses" },
  { key: "exhibitions", href: "/exhibitions" },
  { key: "news", href: "/news" },
  { key: "gallery", href: "/gallery" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;
