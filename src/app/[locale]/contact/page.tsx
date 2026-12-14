import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/page-hero";
import { ContactForm, type ContactLabels } from "./contact-form";
import { getCms } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const ensureStatic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return pageMetadata({
    locale,
    path: "/contact",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const t = await getTranslations("contact");
  const tCommon = await getTranslations("common");
  const { site } = await getCms();

  const labels: ContactLabels = {
    name: t("formName"),
    email: t("formEmail"),
    phone: t("formPhone"),
    type: t("formType"),
    types: t("formTypes"),
    message: t("formMessage"),
    submit: t("formSubmit"),
    submitting: tCommon("submitting"),
    success: t("formSuccess"),
    privacy: t("formPrivacy"),
  };

  const details = [
    { label: t("address"), value: site.address[typedLocale] },
    { label: t("phone"), value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { label: t("email"), value: site.email, href: `mailto:${site.email}` },
    { label: t("hours"), value: site.hours[typedLocale] },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={site.sectionTexts.contact?.title?.[locale as Locale] || t("title")}
        description={site.sectionTexts.contact?.description?.[locale as Locale] || t("subtitle")}
        image={site.banners.contact}
      />

      <section className="section-y">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <h2 className="text-[11px] tracking-[0.24em] text-gold">{t("formTitle")}</h2>
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {details.map((detail) => (
                <div key={detail.label} className="py-4">
                  <dt className="text-[10px] tracking-[0.18em] text-mist">{detail.label}</dt>
                  <dd className="mt-1.5 text-[13px] leading-6 text-ink-soft">
                    {detail.href ? (
                      <a href={detail.href} className="transition-colors hover:text-gold">
                        {detail.value}
                      </a>
                    ) : (
                      detail.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10">
              <p className="text-[10px] tracking-[0.18em] text-mist">{t("follow")}</p>
              <p className="mt-2 text-[13px] text-ink-soft">
                Instagram · Facebook · WeChat {site.social.wechat}
              </p>
            </div>

            <div className="mt-10 border border-line p-5">
              <p className="text-[10px] tracking-[0.18em] text-gold">{t("map")}</p>
              <p className="mt-2 text-[12px] leading-6 text-stone">{t("mapNote")}</p>
              <a
                href={site.social.googleMaps}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-3 inline-block text-[11px] tracking-[0.14em] text-ink transition-colors hover:text-gold"
              >
                Google Maps →
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm labels={labels} />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <iframe
          title={t("map")}
          src="https://maps.google.com/maps?q=21%20Tanjong%20Pagar%20Road%20Singapore&t=&z=16&ie=UTF8&iwloc=&output=embed"
          className="h-[360px] w-full grayscale-[35%] md:h-[440px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
