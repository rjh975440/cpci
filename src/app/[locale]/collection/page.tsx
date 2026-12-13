import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/page-hero";
import { ArtworkCard } from "@/components/artwork-card";
import { getCms } from "@/lib/cms";
import { categoryLabels, eraLabels, gradeLabels, labelOf } from "@/lib/labels";
import { pageMetadata } from "@/lib/seo";
import type { Artwork, Locale } from "@/lib/types";

type FilterKey = "category" | "era" | "grade" | "artist" | "q";

export async function generateMetadata({ params }: PageProps<"/[locale]/collection">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "collection" });
  return pageMetadata({
    locale,
    path: "/collection",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function CollectionPage({
  params,
  searchParams,
}: PageProps<"/[locale]/collection">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("collection");
  const { site } = await getCms();

  return (
    <>
      <PageHero
        eyebrow="Collection"
        title={site.sectionTexts.collection?.title?.[locale as Locale] || t("title")}
        description={site.sectionTexts.collection?.description?.[locale as Locale] || t("subtitle")}
        image={site.banners.collection}
      />
      <Suspense fallback={<CollectionSkeleton />}>
        <CollectionResults locale={locale as Locale} searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function CollectionResults({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: PageProps<"/[locale]/collection">["searchParams"];
}) {
  const t = await getTranslations("collection");
  const tCommon = await getTranslations("common");
  const { artworks, artists } = await getCms();
  const sp = await searchParams;
  const pick = (key: FilterKey) => {
    const value = sp[key];
    return typeof value === "string" ? value : undefined;
  };

  const query = pick("q")?.trim().toLowerCase();
  const filters = {
    category: pick("category"),
    era: pick("era"),
    grade: pick("grade"),
    artist: pick("artist"),
  };

  const results = artworks.filter((artwork) => {
    if (filters.category && artwork.category !== filters.category) return false;
    if (filters.era && artwork.era !== filters.era) return false;
    if (filters.grade && artwork.grade !== filters.grade) return false;
    if (filters.artist && artwork.artistSlug !== filters.artist) return false;
    if (query) {
      const haystack = [
        artwork.title.zh,
        artwork.title.en,
        artwork.summary.zh,
        artwork.summary.en,
        artwork.year,
        artwork.accession,
        artists.find((artist) => artist.slug === artwork.artistSlug)?.name.zh ?? "",
        artists.find((artist) => artist.slug === artwork.artistSlug)?.name.en ?? "",
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  const hrefFor = (key: FilterKey, value?: string) => {
    const next = new URLSearchParams();
    (Object.keys(filters) as Array<keyof typeof filters>).forEach((filterKey) => {
      const current = filterKey === key ? value : filters[filterKey];
      if (current) next.set(filterKey, current);
    });
    if (key !== "q" && query) next.set("q", query);
    const qs = next.toString();
    return qs ? `/collection?${qs}` : "/collection";
  };

  const groups: { key: FilterKey; label: string; map: Record<string, { zh: string; en: string }> }[] = [
    { key: "category", label: t("filterCategory"), map: categoryLabels },
    { key: "era", label: t("filterEra"), map: eraLabels },
    { key: "grade", label: t("filterGrade"), map: gradeLabels },
  ];

  const hasFilter = Object.values(filters).some(Boolean) || Boolean(query);

  return (
    <section className="section-y">
      <div className="container-page">
        <div className="flex flex-col gap-4 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
          <form action={`/${locale}/collection`} method="get" className="flex w-full max-w-sm items-center gap-3">
            <input
              type="search"
              name="q"
              defaultValue={query ?? ""}
              placeholder={locale === "en" ? "Search the collection" : "搜索藏品、作者或编号"}
              className="w-full border-b border-line bg-transparent pb-2 text-sm text-ink outline-none placeholder:text-mist focus:border-gold"
              aria-label={locale === "en" ? "Search the collection" : "搜索藏品"}
            />
            <button
              type="submit"
              className="shrink-0 text-[11px] tracking-[0.16em] text-stone transition-colors hover:text-ink"
            >
              {tCommon("viewDetails")}
            </button>
          </form>
          <p className="text-[11px] tracking-[0.14em] text-stone">
            {results.length} {tCommon("results")}
            {hasFilter ? (
              <Link
                href="/collection"
                className="ml-5 text-gold transition-opacity hover:opacity-70"
              >
                {tCommon("reset")}
              </Link>
            ) : null}
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-14">
          <aside className="space-y-8">
            {groups.map((group) => (
              <div key={group.key}>
                <p className="mb-3 text-[10px] tracking-[0.2em] text-mist">{group.label}</p>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href={hrefFor(group.key, undefined)}
                      className={
                        filters[group.key as "category" | "era" | "grade"]
                          ? "text-[13px] text-stone transition-colors hover:text-ink"
                          : "text-[13px] text-ink underline decoration-gold decoration-1 underline-offset-4"
                      }
                    >
                      {tCommon("all")}
                    </Link>
                  </li>
                  {Object.entries(group.map).map(([value, label]) => {
                    const active = filters[group.key as "category" | "era" | "grade"] === value;
                    return (
                      <li key={value}>
                        <Link
                          href={hrefFor(group.key, value)}
                          className={
                            active
                              ? "text-[13px] text-ink underline decoration-gold decoration-1 underline-offset-4"
                              : "text-[13px] text-stone transition-colors hover:text-ink"
                          }
                        >
                          {labelOf(group.map, value, locale)}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            <div>
              <p className="mb-3 text-[10px] tracking-[0.2em] text-mist">{t("filterArtist")}</p>
              <ul className="space-y-2">
                <li>
                  <Link
                    href={hrefFor("artist", undefined)}
                    className={
                      filters.artist
                        ? "text-[13px] text-stone transition-colors hover:text-ink"
                        : "text-[13px] text-ink underline decoration-gold decoration-1 underline-offset-4"
                    }
                  >
                    {tCommon("all")}
                  </Link>
                </li>
                {artists.map((artist) => {
                  const active = filters.artist === artist.slug;
                  return (
                    <li key={artist.slug}>
                      <Link
                        href={hrefFor("artist", artist.slug)}
                        className={
                          active
                            ? "text-[13px] text-ink underline decoration-gold decoration-1 underline-offset-4"
                            : "text-[13px] text-stone transition-colors hover:text-ink"
                        }
                      >
                        {artist.name[locale]}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          <div>
            {results.length === 0 ? (
              <div className="border border-dashed border-line py-24 text-center">
                <p className="text-sm text-stone">{t("empty")}</p>
                <Link
                  href="/collection"
                  className="mt-6 inline-block text-[11px] tracking-[0.18em] text-gold"
                >
                  {tCommon("reset")}
                </Link>
              </div>
            ) : (
              <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((artwork: Artwork, index: number) => (
                  <ArtworkCard
                    key={artwork.slug}
                    artwork={artwork}
                    locale={locale}
                    artistName={
                      artists.find((artist) => artist.slug === artwork.artistSlug)?.name[
                        locale
                      ] ?? ""
                    }
                    gradeLabel={labelOf(gradeLabels, artwork.grade, locale)}
                    priority={index < 3}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function CollectionSkeleton() {
  return (
    <section className="section-y">
      <div className="container-page grid gap-10 lg:grid-cols-[220px_1fr]">
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="h-3 w-28 bg-paper-deep" />
          ))}
        </div>
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index}>
              <div className="aspect-[4/5] bg-paper-deep" />
              <div className="mt-4 h-4 w-2/3 bg-paper-deep" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
