import type { Metadata } from "next";
import type { WithContext, VisualArtwork } from "schema-dts";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArtworkViewer } from "@/components/artwork-viewer";
import { ArtworkCard } from "@/components/artwork-card";
import { JsonLd } from "@/components/json-ld";
import { getCms } from "@/lib/cms";
import { categoryLabels, eraLabels, gradeLabels, labelOf } from "@/lib/labels";
import { artworkImage } from "@/lib/images";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const ensureStatic = "force-dynamic";

export async function generateStaticParams() {
  const { artworks } = await getCms();
  return artworks.map((artwork) => ({ slug: artwork.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/collection/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const { artworks, artists, site } = await getCms();
  const artwork = artworks.find((item) => item.slug === slug);
  if (!artwork) return {};
  const artist = artists.find((item) => item.slug === artwork.artistSlug);
  const typedLocale = locale as Locale;
  return pageMetadata({
    locale,
    path: `/collection/${slug}`,
    title: `${artwork.title[typedLocale]} · ${artist?.name[typedLocale] ?? site.name[typedLocale]}`,
    description: artwork.summary[typedLocale],
    image: artwork.image || artworkImage(artwork.imagePrompt),
    type: "article",
  });
}

export default async function ArtworkPage({
  params,
}: PageProps<"/[locale]/collection/[slug]">) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const { artworks, artists, site } = await getCms();
  const artistBySlug = new Map(artists.map((artist) => [artist.slug, artist]));
  const artwork = artworks.find((item) => item.slug === slug);
  if (!artwork) notFound();
  const artist = artistBySlug.get(artwork.artistSlug);
  if (!artist) notFound();

  const t = await getTranslations("collection");
  const tCommon = await getTranslations("common");
  const image = artwork.image || artworkImage(artwork.imagePrompt);

  const related = artworks
    .filter(
      (item) =>
        item.slug !== artwork.slug &&
        (item.artistSlug === artwork.artistSlug || item.category === artwork.category),
    )
    .slice(0, 3);

  const jsonLd: WithContext<VisualArtwork> = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: artwork.title[typedLocale],
    alternateName: artwork.title[typedLocale === "zh" ? "en" : "zh"],
    description: artwork.summary[typedLocale],
    image,
    url: absoluteUrl(locale, `/collection/${artwork.slug}`),
    creator: { "@type": "Person", name: artist.name[typedLocale] },
    dateCreated: artwork.year,
    artMedium: artwork.medium[typedLocale],
    artform: labelOf(categoryLabels, artwork.category, locale),
    creditText: site.name[typedLocale],
    copyrightNotice: t("copyright"),
    isPartOf: {
      "@type": "Collection",
      name: `${site.name[typedLocale]} · ${t("title")}`,
    },
  };

  const facts = [
    { label: t("fieldAuthor"), value: artist.name[typedLocale], href: `/artists/${artist.slug}` },
    { label: t("fieldYear"), value: artwork.year },
    { label: t("fieldMedium"), value: artwork.medium[typedLocale] },
    { label: t("fieldDimensions"), value: artwork.dimensions },
    { label: t("fieldCategory"), value: labelOf(categoryLabels, artwork.category, locale) },
    { label: t("fieldEra"), value: labelOf(eraLabels, artwork.era, locale) },
    { label: t("fieldGrade"), value: labelOf(gradeLabels, artwork.grade, locale) },
    { label: t("fieldAccession"), value: artwork.accession },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="pb-16 pt-10 md:pb-24 md:pt-14">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <ArtworkViewer
              src={image}
              alt={`${artwork.title[typedLocale]} — ${artist.name[typedLocale]}`}
              hint={t("viewerHint")}
              label={t("viewDetail")}
            />
            <p className="mt-3 text-[10px] tracking-[0.08em] text-mist">{t("viewerHint")}</p>
          </div>

          <div className="lg:col-span-5">
            <p className="eyebrow">{labelOf(gradeLabels, artwork.grade, locale)}</p>
            <h1 className="mt-4 text-[2.4rem] leading-tight tracking-[0.04em] md:text-[3rem]">
              {artwork.title[typedLocale]}
            </h1>
            <Link
              href={`/artists/${artist.slug}`}
              className="mt-4 inline-block text-[13px] tracking-[0.1em] text-stone transition-colors hover:text-gold"
            >
              {artist.name[typedLocale]} · {artwork.year}
            </Link>

            <p className="mt-8 text-[14px] leading-8 text-ink-soft">{artwork.summary[typedLocale]}</p>

            <dl className="mt-10 divide-y divide-line border-y border-line">
              {facts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-3 gap-4 py-3.5">
                  <dt className="text-[11px] tracking-[0.1em] text-mist">{fact.label}</dt>
                  <dd className="col-span-2 text-[13px] text-ink-soft">
                    {fact.href ? (
                      <Link href={fact.href} className="transition-colors hover:text-gold">
                        {fact.value}
                      </Link>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <p className="mb-3 text-[10px] tracking-[0.2em] text-mist">{t("tags")}</p>
              <div className="flex flex-wrap gap-2">
                {artwork.tags.map((tag) => (
                  <span
                    key={tag.zh}
                    className="border border-line px-3 py-1 text-[10px] tracking-[0.1em] text-stone"
                  >
                    {tag[typedLocale]}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16 md:py-20">
        <div className="container-page grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="text-[11px] tracking-[0.24em] text-gold">{t("appreciationTitle")}</h2>
            <p className="mt-6 text-[14px] leading-9 text-ink-soft">
              {artwork.appreciation[typedLocale]}
            </p>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <h2 className="text-[11px] tracking-[0.24em] text-gold">{t("provenanceTitle")}</h2>
            <p className="mt-6 text-[13px] leading-8 text-stone">{artwork.provenance[typedLocale]}</p>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="border-t border-line py-16 md:py-20">
          <div className="container-page">
            <div className="flex items-end justify-between">
              <h2 className="text-2xl md:text-[1.9rem]">{t("relatedTitle")}</h2>
              <Link
                href="/collection"
                className="text-[11px] tracking-[0.18em] text-stone transition-colors hover:text-ink"
              >
                {tCommon("viewAll")} →
              </Link>
            </div>
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ArtworkCard
                  key={item.slug}
                  artwork={item}
                  locale={typedLocale}
                  artistName={artistBySlug.get(item.artistSlug)?.name[typedLocale] ?? ""}
                  gradeLabel={labelOf(gradeLabels, item.grade, locale)}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-t border-line bg-paper-deep/50">
        <div className="container-page py-8">
          <p className="text-[11px] leading-6 text-mist">{t("copyright")}</p>
        </div>
      </section>
    </>
  );
}
