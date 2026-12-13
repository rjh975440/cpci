import type { Metadata } from "next";
import type { WithContext, Organization } from "schema-dts";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { SiteHeader, type NavItem } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { getCms } from "@/lib/cms";
import { mainNav } from "@/lib/site";
import type { Locale } from "@/lib/types";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site" });
  const { site } = await getCms();
  const typedLocale = locale as Locale;

  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name[typedLocale]} · ${site.slogan[typedLocale]}`,
      template: `%s · ${site.name[typedLocale]}`,
    },
    description: site.description[typedLocale] || t("description"),
    applicationName: site.name[typedLocale],
    alternates: {
      languages: {
        "zh-Hans": "/zh",
        en: "/en",
        "x-default": "/zh",
      },
    },
    openGraph: {
      type: "website",
      siteName: site.name[typedLocale],
      title: `${site.name[typedLocale]} · ${site.slogan[typedLocale]}`,
      description: site.description[typedLocale] || t("description"),
      locale: locale === "en" ? "en_SG" : "zh_SG",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const typedLocale = locale as Locale;
  const [tNav, tCommon, tFooter] = await Promise.all([
    getTranslations("nav"),
    getTranslations("common"),
    getTranslations("footer"),
  ]);
  const { site } = await getCms();

  const navItems: NavItem[] = mainNav.map((item) => ({
    key: item.key,
    href: item.href,
    label: tNav(item.key),
  }));

  const organization: WithContext<Organization> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name[typedLocale],
    alternateName: site.name[typedLocale === "en" ? "zh" : "en"],
    url: site.url,
    slogan: site.slogan[typedLocale],
    foundingDate: site.founded,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address[typedLocale],
      addressLocality: "Singapore",
      postalCode: "088444",
      addressCountry: "SG",
    },
    sameAs: [site.social.instagram, site.social.facebook],
  };

  return (
    <html lang={typedLocale === "zh" ? "zh-Hans" : "en"}>
      <body className="flex min-h-screen flex-col">
        <JsonLd data={organization} />
        <NextIntlClientProvider locale={typedLocale}>
          <SiteHeader
            locale={typedLocale}
            siteName={site.name[typedLocale]}
            siteNameEn={site.name[typedLocale === "en" ? "zh" : "en"]}
            items={navItems}
            switchLabel={tCommon("switchLocale")}
            menuLabel={tCommon("menu")}
            closeLabel={tCommon("close")}
          />
          <main className="flex-1">{children}</main>
          <SiteFooter
            locale={typedLocale}
            navLabels={Object.fromEntries(mainNav.map((item) => [item.key, tNav(item.key)]))}
            labels={{
              explore: tFooter("explore"),
              contact: tFooter("contact"),
              follow: tFooter("follow"),
              copyright: tFooter("copyright"),
              privacy: tFooter("privacy"),
              terms: tFooter("terms"),
              notice: tFooter("notice"),
            }}
            siteName={site.name[typedLocale]}
            slogan={site.slogan[typedLocale]}
            address={site.address[typedLocale]}
            hours={site.hours[typedLocale]}
            phone={site.phone}
            email={site.email}
            social={site.social}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
