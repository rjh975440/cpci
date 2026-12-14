import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/page-hero";
import { Media } from "@/components/media";
import { getCms } from "@/lib/cms";
import { imageUrl } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const ensureStatic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return pageMetadata({
    locale,
    path: "/about",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const t = await getTranslations("about");
  const { about, site } = await getCms();

  return (
    <>
      <PageHero
        eyebrow="About"
        title={site.sectionTexts.about?.title?.[locale as Locale] || t("title")}
        description={site.sectionTexts.about?.description?.[locale as Locale] || t("subtitle")}
        image={site.banners.about}
      />

      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="overflow-hidden bg-paper-deep">
              <div className="aspect-[4/3]">
                <Media
                  src={imageUrl(about.venuePrompts[0], "landscape_4_3")}
                  alt={t("venue")}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="eyebrow">Since {site.founded}</p>
            <h2 className="mt-5 text-3xl leading-snug md:text-[2.2rem]">
              {typedLocale === "en" ? "A home for the brush in Southeast Asia" : "南洋一院，笔墨为家"}
            </h2>
            <p className="mt-6 text-[14px] leading-9 text-ink-soft">
              {about.intro[typedLocale]}
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-ink py-16 text-paper">
        <div className="container-page">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {about.milestones.map((milestone) => (
              <div key={milestone.year} className="border-t border-paper/20 pt-4">
                <p className="font-serif text-2xl tracking-[0.06em] text-gold">{milestone.year}</p>
                <p className="mt-2 text-[12px] leading-6 text-paper/70">{milestone[typedLocale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-[11px] tracking-[0.24em] text-gold">{t("history")}</h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {about.history[typedLocale].map((paragraph) => (
              <p key={paragraph} className="mb-6 text-[14px] leading-9 text-ink-soft">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16 md:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-[11px] tracking-[0.24em] text-gold">{t("structure")}</h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <dl className="divide-y divide-line border-y border-line">
              {about.structure.map((member) => (
                <div key={member.role.zh} className="grid grid-cols-3 gap-4 py-4">
                  <dt className="text-[11px] tracking-[0.1em] text-mist">
                    {member.role[typedLocale]}
                  </dt>
                  <dd className="col-span-2 text-[13px] text-ink-soft">
                    {member.name[typedLocale]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16 md:py-20">
        <div className="container-page">
          <h2 className="text-[11px] tracking-[0.24em] text-gold">{t("venue")}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {about.venuePrompts.map((prompt, index) => (
              <div key={prompt} className="overflow-hidden">
                <div className="aspect-[4/3]">
                  <Media
                    src={imageUrl(prompt, "landscape_4_3")}
                    alt={`${t("venue")} ${index + 1}`}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-deep/40 py-16 md:py-20">
        <div className="container-page grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-[11px] tracking-[0.24em] text-gold">{t("honors")}</h2>
            <ul className="mt-6 space-y-3">
              {about.honors[typedLocale].map((honor) => (
                <li key={honor} className="text-[13px] leading-7 text-stone">
                  {honor}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[11px] tracking-[0.24em] text-gold">{t("partners")}</h2>
            <ul className="mt-6 space-y-3">
              {about.partners.map((partner) => (
                <li key={partner.zh} className="text-[13px] leading-7 text-stone">
                  {partner[typedLocale]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
