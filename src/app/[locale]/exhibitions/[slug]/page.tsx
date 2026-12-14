import type { Metadata } from "next";
import type { WithContext, ExhibitionEvent } from "schema-dts";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Media } from "@/components/media";
import { ArtworkCard } from "@/components/artwork-card";
import { JsonLd } from "@/components/json-ld";
import { getCms } from "@/lib/cms";
import { gradeLabels, labelOf, tourTypeLabels } from "@/lib/labels";
import { imageUrl } from "@/lib/images";
import { absoluteUrl, formatDateRange, pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const ensureStatic = "force-dynamic";

export async function generateStaticParams() {
  const { exhibitions } = await getCms();
  return exhibitions.map((exhibition) => ({ slug: exhibition.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/exhibitions/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const { exhibitions } = await getCms();
  const exhibition = exhibitions.find((item) => item.slug === slug);
  if (!exhibition) return {};
  const typedLocale = locale as Locale;
  return pageMetadata({
    locale,
    path: `/exhibitions/${slug}`,
    title: exhibition.title[typedLocale],
    description: exhibition.intro[typedLocale],
    image: imageUrl(exhibition.posterPrompt, "landscape_4_3"),
    type: "article",
  });
}

export default async function ExhibitionPage({
  params,
}: PageProps<"/[locale]/exhibitions/[slug]">) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const { exhibitions, artworks, artists, site } = await getCms();
  const artistBySlug = new Map(artists.map((artist) => [artist.slug, artist]));
  const exhibition = exhibitions.find((item) => item.slug === slug);
  if (!exhibition) notFound();

  const t = await getTranslations("exhibitions");

  const related = exhibition.artworkSlugs
    .map((artworkSlug) => artworks.find((artwork) => artwork.slug === artworkSlug))
    .filter((artwork) => Boolean(artwork));

  const jsonLd: WithContext<ExhibitionEvent> = {
    "@context": "https://schema.org",
    "@type": "ExhibitionEvent",
    name: exhibition.title[typedLocale],
    description: exhibition.intro[typedLocale],
    startDate: exhibition.start,
    endDate: exhibition.end,
    url: absoluteUrl(locale, `/exhibitions/${exhibition.slug}`),
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: exhibition.venue[typedLocale],
      address: site.address[typedLocale],
    },
    organizer: { "@type": "Organization", name: site.name[typedLocale], url: site.url },
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="pb-16 pt-10 md:pb-20 md:pt-14">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="overflow-hidden bg-paper-deep">
              <div className="aspect-[4/3]">
                <Media
                  src={imageUrl(exhibition.posterPrompt, "landscape_4_3")}
                  alt={exhibition.title[typedLocale]}
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <p className="eyebrow">{labelOf(tourTypeLabels, exhibition.type, locale)}</p>
            <h1 className="mt-4 text-[2.2rem] leading-tight tracking-[0.02em] md:text-[2.9rem]">
              {exhibition.title[typedLocale]}
            </h1>
            <dl className="mt-8 divide-y divide-line border-y border-line">
              <div className="flex justify-between gap-6 py-3.5">
                <dt className="text-[11px] tracking-[0.1em] text-mist">{t("period")}</dt>
                <dd className="text-right text-[13px] text-ink-soft">
                  {formatDateRange(exhibition.start, exhibition.end, locale)}
                </dd>
              </div>
              <div className="flex justify-between gap-6 py-3.5">
                <dt className="text-[11px] tracking-[0.1em] text-mist">{t("venue")}</dt>
                <dd className="text-right text-[13px] text-ink-soft">
                  {exhibition.venue[typedLocale]}
                </dd>
              </div>
            </dl>
            <p className="mt-8 text-[14px] leading-9 text-ink-soft">
              {exhibition.intro[typedLocale]}
            </p>
            <Link
              href="/contact"
              className="mt-10 inline-block border border-ink px-8 py-3.5 text-[11px] tracking-[0.2em] text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              {t("register")}
            </Link>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="border-t border-line py-16 md:py-20">
          <div className="container-page">
            <h2 className="text-2xl md:text-[1.9rem]">{t("related")}</h2>
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((artwork) =>
                artwork ? (
                  <ArtworkCard
                    key={artwork.slug}
                    artwork={artwork}
                    locale={typedLocale}
                    artistName={artistBySlug.get(artwork.artistSlug)?.name[typedLocale] ?? ""}
                    gradeLabel={labelOf(gradeLabels, artwork.grade, locale)}
                  />
                ) : null,
              )}
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-t border-line bg-paper-deep/40 py-10">
        <div className="container-page">
          <Link
            href="/exhibitions"
            className="text-[11px] tracking-[0.18em] text-stone transition-colors hover:text-ink"
          >
            ← {t("backToList")}
          </Link>
        </div>
      </section>
    </>
  );
}
