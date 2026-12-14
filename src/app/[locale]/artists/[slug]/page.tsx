import type { Metadata } from "next";
import type { WithContext, Person } from "schema-dts";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Media } from "@/components/media";
import { ArtworkCard } from "@/components/artwork-card";
import { JsonLd } from "@/components/json-ld";
import { getCms } from "@/lib/cms";
import { gradeLabels, labelOf } from "@/lib/labels";
import { portraitImage } from "@/lib/images";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const ensureStatic = "force-dynamic";

export async function generateStaticParams() {
  const { artists } = await getCms();
  return artists.map((artist) => ({ slug: artist.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/artists/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const { artists } = await getCms();
  const artist = artists.find((item) => item.slug === slug);
  if (!artist) return {};
  const typedLocale = locale as Locale;
  return pageMetadata({
    locale,
    path: `/artists/${slug}`,
    title: `${artist.name[typedLocale]} · ${artist.title[typedLocale]}`,
    description: artist.bio[typedLocale],
    image: portraitImage(artist.portraitPrompt),
    type: "article",
  });
}

export default async function ArtistPage({ params }: PageProps<"/[locale]/artists/[slug]">) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const { artists, artworks } = await getCms();
  const artist = artists.find((item) => item.slug === slug);
  if (!artist) notFound();

  const t = await getTranslations("artists");
  const works = artworks.filter((artwork) => artwork.artistSlug === artist.slug);

  const jsonLd: WithContext<Person> = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: artist.name[typedLocale],
    alternateName: artist.name[typedLocale === "zh" ? "en" : "zh"],
    jobTitle: artist.title[typedLocale],
    description: artist.bio[typedLocale],
    image: portraitImage(artist.portraitPrompt),
    url: absoluteUrl(locale, `/artists/${artist.slug}`),
    nationality: typedLocale === "en" ? "Singapore" : "新加坡",
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="pb-16 pt-10 md:pb-24 md:pt-14">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="overflow-hidden bg-paper-deep">
              <div className="aspect-[3/4]">
                <Media
                  src={portraitImage(artist.portraitPrompt)}
                  alt={artist.name[typedLocale]}
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <dl className="mt-8 divide-y divide-line border-y border-line">
              <div className="flex justify-between py-3">
                <dt className="text-[11px] tracking-[0.1em] text-mist">
                  {typedLocale === "en" ? "Born" : "出生"}
                </dt>
                <dd className="text-[13px] text-ink-soft">{artist.born}</dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-[11px] tracking-[0.1em] text-mist">
                  {typedLocale === "en" ? "Based in" : "现居"}
                </dt>
                <dd className="text-[13px] text-ink-soft">{artist.based[typedLocale]}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <p className="eyebrow">{artist.title[typedLocale]}</p>
            <h1 className="mt-4 font-serif text-[2.6rem] leading-tight tracking-[0.06em] md:text-[3.4rem]">
              {artist.name[typedLocale]}
            </h1>
            <p className="mt-8 text-[14px] leading-9 text-ink-soft">{artist.bio[typedLocale]}</p>

            <div className="mt-12">
              <h2 className="text-[11px] tracking-[0.24em] text-gold">{t("style")}</h2>
              <p className="mt-5 text-[13px] leading-8 text-stone">{artist.style[typedLocale]}</p>
            </div>

            <div className="mt-12">
              <h2 className="text-[11px] tracking-[0.24em] text-gold">{t("resume")}</h2>
              <ul className="mt-5 space-y-4 border-l border-line pl-6">
                {artist.resume.map((entry) => (
                  <li key={entry.zh} className="relative text-[13px] leading-7 text-stone">
                    <span className="absolute -left-[27px] top-2.5 h-1.5 w-1.5 rounded-full bg-gold" />
                    {entry[typedLocale]}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12">
              <h2 className="text-[11px] tracking-[0.24em] text-gold">{t("honors")}</h2>
              <ul className="mt-5 space-y-3">
                {artist.honors.map((honor) => (
                  <li key={honor.zh} className="text-[13px] leading-7 text-stone">
                    {honor[typedLocale]}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {works.length > 0 ? (
        <section className="border-t border-line py-16 md:py-20">
          <div className="container-page">
            <h2 className="text-2xl md:text-[1.9rem]">{t("works")}</h2>
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {works.map((artwork) => (
                <ArtworkCard
                  key={artwork.slug}
                  artwork={artwork}
                  locale={typedLocale}
                  artistName={artist.name[typedLocale]}
                  gradeLabel={labelOf(gradeLabels, artwork.grade, locale)}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
