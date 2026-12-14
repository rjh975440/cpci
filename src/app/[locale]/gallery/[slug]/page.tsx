import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Gallery3DViewer } from "@/components/gallery-3d";
import type { TourSceneView } from "@/components/panorama-viewer";
import { getCms } from "@/lib/cms";
import { gradeLabels, labelOf } from "@/lib/labels";
import { artworkImage, panoramaImage } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const ensureStatic = "force-dynamic";

export async function generateStaticParams() {
  const { tours } = await getCms();
  return tours.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/gallery/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const { tours } = await getCms();
  const tour = tours.find((item) => item.slug === slug);
  if (!tour) return {};
  const typedLocale = locale as Locale;
  const t = await getTranslations({ locale, namespace: "gallery" });
  return pageMetadata({
    locale,
    path: `/gallery/${slug}`,
    title: `${tour.name[typedLocale]} · ${t("title")}`,
    description: t("subtitle"),
    image: tour.cover || panoramaImage(tour.coverPrompt),
  });
}

export default async function TourPage({ params }: PageProps<"/[locale]/gallery/[slug]">) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const { tours, artworks, artists } = await getCms();
  const artworkBySlug = new Map(artworks.map((artwork) => [artwork.slug, artwork]));
  const artistBySlug = new Map(artists.map((artist) => [artist.slug, artist]));
  const tour = tours.find((item) => item.slug === slug);
  if (!tour) notFound();

  const t = await getTranslations("gallery");
  const tCommon = await getTranslations("common");

  const scenes: TourSceneView[] = tour.scenes.map((scene) => ({
    id: scene.id,
    name: scene.name[typedLocale],
    image: scene.panorama || panoramaImage(scene.imagePrompt),
    hotspots: scene.hotspots.flatMap((hotspot) => {
      const artwork = artworkBySlug.get(hotspot.artworkSlug);
      if (!artwork) return [];
      const artist = artistBySlug.get(artwork.artistSlug);
      return [
        {
          artworkSlug: artwork.slug,
          title: artwork.title[typedLocale],
          meta: `${artist?.name[typedLocale] ?? ""} · ${labelOf(
            gradeLabels,
            artwork.grade,
            locale,
          )}`,
          image: artwork.image || artworkImage(artwork.imagePrompt),
          href: `/collection/${artwork.slug}`,
          yaw: hotspot.yaw,
          pitch: hotspot.pitch,
        },
      ];
    }),
  }));

  return (
    <>
      <section className="py-10 md:py-14">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">{t("title")}</p>
              <h1 className="mt-3 text-[2rem] leading-tight md:text-[2.6rem]">
                {tour.name[typedLocale]}
              </h1>
            </div>
            <Link
              href="/collection"
              className="text-[11px] tracking-[0.18em] text-stone transition-colors hover:text-ink"
            >
              {t("fallback")} →
            </Link>
          </div>

          <div className="mt-8">
            <Gallery3DViewer
              scenes={scenes}
              labels={{
                tips: t("tips"),
                tips3d: t("tips3d"),
                fallback: t("fallback"),
                viewDetails: tCommon("viewDetails"),
                fullscreen: t("fullscreen"),
                exitFullscreen: t("exitFullscreen"),
              }}
            />
          </div>

          <div className="mt-10 grid gap-4 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {scenes.map((scene, index) => (
              <div key={scene.id} className="flex items-baseline gap-3">
                <span className="font-serif text-[11px] text-mist">0{index + 1}</span>
                <div>
                  <p className="text-[12px] tracking-[0.06em] text-ink-soft">{scene.name}</p>
                  <p className="mt-1 text-[10px] text-mist">
                    {scene.hotspots.length} {typedLocale === "en" ? "works" : "件作品"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
