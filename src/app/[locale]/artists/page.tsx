import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/page-hero";
import { ArtistCard } from "@/components/artist-card";
import { getCms } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const ensureStatic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/[locale]/artists">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "artists" });
  return pageMetadata({
    locale,
    path: "/artists",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function ArtistsPage({ params }: PageProps<"/[locale]/artists">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("artists");
  const { artists, site } = await getCms();

  return (
    <>
      <PageHero
        eyebrow="Artists"
        title={site.sectionTexts.artists?.title?.[locale as Locale] || t("title")}
        description={site.sectionTexts.artists?.description?.[locale as Locale] || t("subtitle")}
        image={site.banners.artists}
      />
      <section className="section-y">
        <div className="container-page grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {artists.map((artist) => (
            <ArtistCard key={artist.slug} artist={artist} locale={locale as Locale} />
          ))}
        </div>
      </section>
    </>
  );
}
