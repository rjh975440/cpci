import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/page-hero";
import { NewsCard } from "@/components/news-card";
import { getCms } from "@/lib/cms";
import { labelOf, newsCategoryLabels } from "@/lib/labels";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export async function generateMetadata({ params }: PageProps<"/[locale]/news">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "news" });
  return pageMetadata({
    locale,
    path: "/news",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function NewsPage({ params, searchParams }: PageProps<"/[locale]/news">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("news");
  const { site } = await getCms();

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title={site.sectionTexts.news?.title?.[locale as Locale] || t("title")}
        description={site.sectionTexts.news?.description?.[locale as Locale] || t("subtitle")}
        image={site.banners.news}
      />
      <Suspense fallback={<div className="section-y" />}>
        <NewsResults locale={locale as Locale} searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function NewsResults({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: PageProps<"/[locale]/news">["searchParams"];
}) {
  const sp = await searchParams;
  const active = typeof sp.category === "string" ? sp.category : undefined;
  const tCommon = await getTranslations("common");
  const { news } = await getCms();
  const sorted = [...news].sort((a, b) => b.date.localeCompare(a.date));
  const results = active ? sorted.filter((post) => post.category === active) : sorted;

  return (
    <section className="section-y">
      <div className="container-page">
        <div className="flex flex-wrap gap-x-6 gap-y-3 border-b border-line pb-6">
          <Link
            href="/news"
            className={
              active
                ? "text-[12px] tracking-[0.1em] text-stone hover:text-ink"
                : "text-[12px] tracking-[0.1em] text-ink underline decoration-gold underline-offset-4"
            }
          >
            {tCommon("all")}
          </Link>
          {Object.keys(newsCategoryLabels).map((key) => (
            <Link
              key={key}
              href={`/news?category=${key}`}
              className={
                active === key
                  ? "text-[12px] tracking-[0.1em] text-ink underline decoration-gold underline-offset-4"
                  : "text-[12px] tracking-[0.1em] text-stone hover:text-ink"
              }
            >
              {labelOf(newsCategoryLabels, key, locale)}
            </Link>
          ))}
        </div>

        <div className="mt-12 divide-y divide-line">
          {results.map((post) => (
            <div key={post.slug} className="py-10 first:pt-0">
              <NewsCard post={post} locale={locale} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
