import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/page-hero";
import { Media } from "@/components/media";
import { getCms } from "@/lib/cms";
import { panoramaImage } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const ensureStatic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/[locale]/gallery">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "gallery" });
  return pageMetadata({
    locale,
    path: "/gallery",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function GalleryPage({ params }: PageProps<"/[locale]/gallery">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const t = await getTranslations("gallery");
  const tCommon = await getTranslations("common");
  const { tours, site } = await getCms();

  return (
    <>
      <PageHero
        eyebrow="Virtual Gallery"
        title={site.sectionTexts.gallery?.title?.[locale as Locale] || t("title")}
        description={site.sectionTexts.gallery?.description?.[locale as Locale] || t("subtitle")}
        image={site.banners.gallery}
      />
      <section className="section-y">
        <div className="container-page space-y-16">
          {tours.map((tour) => (
            <article key={tour.slug} className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <Link href={`/gallery/${tour.slug}`} className="group block overflow-hidden bg-paper-deep">
                  <div className="aspect-[16/9]">
                    <Media
                      src={tour.cover || panoramaImage(tour.coverPrompt)}
                      alt={tour.name[typedLocale]}
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </Link>
              </div>
              <div className="lg:col-span-4">
                <p className="eyebrow">{t("scenes")}</p>
                <h2 className="mt-4 font-serif text-2xl leading-snug">{tour.name[typedLocale]}</h2>
                <ul className="mt-5 space-y-2 text-[12px] tracking-[0.06em] text-stone">
                  {tour.scenes.map((scene, index) => (
                    <li key={scene.id}>
                      0{index + 1} · {scene.name[typedLocale]}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/gallery/${tour.slug}`}
                  className="mt-8 inline-block bg-ink px-8 py-3.5 text-[11px] tracking-[0.2em] text-paper transition-colors hover:bg-ink-soft"
                >
                  {t("enter")} →
                </Link>
                <p className="mt-6 text-[11px] leading-6 text-mist">{t("tips")}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-paper-deep/40 py-16">
        <div className="container-page">
          <p className="eyebrow mb-4">{tCommon("viewAll")}</p>
          <h2 className="text-2xl">{t("fallback")}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tours[0].scenes.map((scene) => (
              <div key={scene.id} className="overflow-hidden">
                <div className="aspect-[4/3]">
                  <Media
                    src={scene.panorama || panoramaImage(scene.imagePrompt)}
                    alt={scene.name[typedLocale]}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-3 text-[11px] tracking-[0.1em] text-stone">
                  {scene.name[typedLocale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
