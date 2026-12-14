import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/page-hero";
import { ExhibitionCard } from "@/components/exhibition-card";
import { getCms } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const ensureStatic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/[locale]/exhibitions">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "exhibitions" });
  return pageMetadata({
    locale,
    path: "/exhibitions",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function ExhibitionsPage({ params }: PageProps<"/[locale]/exhibitions">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const t = await getTranslations("exhibitions");
  const { exhibitions, site } = await getCms();
  const ofType = (type: string) => exhibitions.filter((exhibition) => exhibition.type === type);

  const groups = [
    { key: "current", label: t("current"), items: ofType("current") },
    { key: "upcoming", label: t("upcoming"), items: ofType("upcoming") },
    { key: "past", label: t("past"), items: ofType("past") },
  ];

  return (
    <>
      <PageHero
        eyebrow="Exhibitions"
        title={site.sectionTexts.exhibitions?.title?.[locale as Locale] || t("title")}
        description={site.sectionTexts.exhibitions?.description?.[locale as Locale] || t("subtitle")}
        image={site.banners.exhibitions}
      />
      {groups.map((group) =>
        group.items.length === 0 ? null : (
          <section key={group.key} className="border-b border-line py-16 last:border-0 md:py-20">
            <div className="container-page">
              <div className="flex items-baseline gap-4">
                <h2 className="text-2xl md:text-[1.9rem]">{group.label}</h2>
                <span className="text-[11px] tabular-nums text-mist">0{group.items.length}</span>
              </div>
              <div className="mt-10 grid gap-10 md:grid-cols-2">
                {group.items.map((exhibition) => (
                  <ExhibitionCard
                    key={exhibition.slug}
                    exhibition={exhibition}
                    locale={typedLocale}
                  />
                ))}
              </div>
            </div>
          </section>
        ),
      )}
    </>
  );
}
