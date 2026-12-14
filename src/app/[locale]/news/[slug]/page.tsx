import type { Metadata } from "next";
import type { WithContext, Article } from "schema-dts";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Media } from "@/components/media";
import { JsonLd } from "@/components/json-ld";
import { getCms } from "@/lib/cms";
import { labelOf, newsCategoryLabels } from "@/lib/labels";
import { imageUrl } from "@/lib/images";
import { absoluteUrl, formatDate, pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const ensureStatic = "force-dynamic";

export async function generateStaticParams() {
  const { news } = await getCms();
  return news.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/news/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const { news } = await getCms();
  const post = news.find((item) => item.slug === slug);
  if (!post) return {};
  const typedLocale = locale as Locale;
  return pageMetadata({
    locale,
    path: `/news/${slug}`,
    title: post.title[typedLocale],
    description: post.excerpt[typedLocale],
    image: imageUrl(post.coverPrompt, "landscape_16_9"),
    type: "article",
  });
}

export default async function NewsArticlePage({ params }: PageProps<"/[locale]/news/[slug]">) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const { news, site } = await getCms();
  const post = news.find((item) => item.slug === slug);
  if (!post) notFound();

  const t = await getTranslations("news");
  const cover = imageUrl(post.coverPrompt, "landscape_16_9");

  const jsonLd: WithContext<Article> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title[typedLocale],
    description: post.excerpt[typedLocale],
    image: cover,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: typedLocale === "en" ? "en-SG" : "zh-Hans",
    author: { "@type": "Organization", name: site.name[typedLocale] },
    publisher: {
      "@type": "Organization",
      name: site.name[typedLocale],
      url: site.url,
    },
    mainEntityOfPage: absoluteUrl(locale, `/news/${post.slug}`),
    articleSection: labelOf(newsCategoryLabels, post.category, locale),
  };

  const related = news
    .filter((item) => item.slug !== post.slug)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <>
      <JsonLd data={jsonLd} />

      <article className="pb-20 pt-12 md:pt-16">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center gap-4 text-[10px] tracking-[0.16em] text-mist">
              <span className="text-gold">{labelOf(newsCategoryLabels, post.category, locale)}</span>
              <span>{formatDate(post.date, locale)}</span>
            </div>
            <h1 className="mt-5 text-[2rem] leading-[1.3] tracking-[0.02em] md:text-[2.9rem]">
              {post.title[typedLocale]}
            </h1>
            <p className="mt-6 text-[13px] text-stone">
              {t("published")} {formatDate(post.date, locale)} · {post.author[typedLocale]}
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-4xl overflow-hidden bg-paper-deep">
            <div className="aspect-[16/9]">
              <Media
                src={cover}
                alt={post.title[typedLocale]}
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="prose-cn mx-auto mt-12 max-w-3xl">
            <p className="text-[15px] leading-9 text-ink-soft">{post.excerpt[typedLocale]}</p>
            {post.body.map((paragraph) => (
              <p key={paragraph.zh} className="text-[14px] leading-9">
                {paragraph[typedLocale]}
              </p>
            ))}
          </div>

          <div className="mx-auto mt-14 max-w-3xl border-t border-line pt-8">
            <Link
              href="/news"
              className="text-[11px] tracking-[0.18em] text-stone transition-colors hover:text-ink"
            >
              ← {t("backToList")}
            </Link>
          </div>
        </div>
      </article>

      <section className="border-t border-line bg-paper-deep/40 py-16">
        <div className="container-page">
          <h2 className="text-2xl">{t("title")}</h2>
          <div className="mt-8 divide-y divide-line">
            {related.map((item) => (
              <div key={item.slug} className="py-6">
                <p className="text-[10px] tracking-[0.16em] text-mist">
                  {formatDate(item.date, locale)}
                </p>
                <Link
                  href={`/news/${item.slug}`}
                  className="mt-2 block font-serif text-lg transition-colors hover:text-gold"
                >
                  {item.title[typedLocale]}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
