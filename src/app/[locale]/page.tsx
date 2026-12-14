import { Link } from "@/i18n/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Media } from "@/components/media";
import { SectionHeading } from "@/components/section-heading";
import { ArtworkCard } from "@/components/artwork-card";
import { ExhibitionCard } from "@/components/exhibition-card";
import { NewsCard } from "@/components/news-card";
import { artworkImage, panoramaImage } from "@/lib/images";
import { gradeLabels, labelOf, audienceLabels, formatLabels, subjectLabels } from "@/lib/labels";
import { getCms } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const ensureStatic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site" });
  return pageMetadata({
    locale,
    path: "/",
    title: `${t("name")} · ${t("slogan")}`,
    description: t("description"),
  });
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const [t, tCommon, tNav] = await Promise.all([
    getTranslations("home"),
    getTranslations("common"),
    getTranslations("nav"),
  ]);
  const { artworks, artists, courses, news, exhibitions, tours, site } = await getCms();
  const artistBySlug = new Map(artists.map((artist) => [artist.slug, artist]));

  const hero = artworks.find((artwork) => artwork.slug === "mist-over-nanyang") ?? artworks[0];
  const featured = artworks.filter((artwork) => artwork.featured).slice(0, 4);
  const current = exhibitions.filter((exhibition) => exhibition.type === "current");
  const upcoming = exhibitions.filter((exhibition) => exhibition.type === "upcoming");
  const tour = tours[0];
  const latestNews = [...news].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const stats = [
    { value: "1,200+", label: t("statWorks") },
    { value: "18", label: t("statArtists") },
    { value: "28", label: t("statYears") },
    { value: "9", label: t("statCourses") },
  ];

  return (
    <>
      <section className="relative flex min-h-[82vh] items-center overflow-hidden bg-ink">
        <Media
          src={hero.image || artworkImage(hero.imagePrompt)}
          alt={hero.title[typedLocale]}
          priority
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/45 to-ink/90" />
        <div className="container-page relative z-10 py-24 text-paper">
          <p className="eyebrow animate-fade-up text-gold">{t("heroEyebrow")}</p>
          <h1 className="mt-8 animate-fade-up font-serif text-[2.9rem] leading-[1.18] tracking-[0.14em] md:text-[5rem]">
            {t("heroTitle")}
            <span className="mt-2 block text-paper/85">{t("heroSubtitle")}</span>
          </h1>
          <p className="mt-9 max-w-xl animate-fade-up text-[13px] leading-8 text-paper/70 md:text-sm">
            {t("heroDesc")}
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Link
              href="/collection"
              className="bg-paper px-8 py-3.5 text-[11px] tracking-[0.22em] text-ink transition-colors hover:bg-white"
            >
              {t("enterCollection")}
            </Link>
            <Link
              href="/about"
              className="border border-paper/30 px-8 py-3.5 text-[11px] tracking-[0.22em] text-paper/90 transition-colors hover:border-paper/70"
            >
              {t("aboutAcademy")}
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 right-6 hidden items-center gap-3 text-[9px] tracking-[0.3em] text-paper/40 md:flex">
          <span className="block h-10 w-px bg-paper/30" />
          {site.founded}
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-page grid grid-cols-2 divide-line md:grid-cols-4 md:divide-x">
          {stats.map((stat) => (
            <div key={stat.label} className="px-2 py-8 text-center md:py-10">
              <p className="font-serif text-2xl tracking-[0.06em] md:text-3xl">{stat.value}</p>
              <p className="mt-2 text-[10px] tracking-[0.18em] text-stone">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow mb-6">Since {site.founded}</p>
            <h2 className="text-3xl leading-snug md:text-[2.4rem]">{t("introTitle")}</h2>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="text-sm leading-8 text-stone">{t("introDesc")}</p>
            <Link
              href="/about"
              className="mt-8 inline-block border-b border-ink/30 pb-1 text-[11px] tracking-[0.2em] text-ink transition-colors hover:border-gold hover:text-gold"
            >
              {t("aboutAcademy")} →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line pb-24 pt-20">
        <div className="container-page">
          <SectionHeading
            eyebrow={tNav("collection")}
            title={t("featuredTitle")}
            description={t("featuredDesc")}
            action={
              <Link
                href="/collection"
                className="text-[11px] tracking-[0.2em] text-ink transition-colors hover:text-gold"
              >
                {tCommon("viewAll")} →
              </Link>
            }
          />
          <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((artwork, index) => (
              <ArtworkCard
                key={artwork.slug}
                artwork={artwork}
                locale={typedLocale}
                artistName={artistBySlug.get(artwork.artistSlug)?.name[typedLocale] ?? ""}
                gradeLabel={labelOf(gradeLabels, artwork.grade, locale)}
                priority={index === 0}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-paper md:py-24">
        <div className="container-page">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow mb-5 text-gold">{tNav("courses")}</p>
              <h2 className="text-3xl leading-snug text-paper md:text-[2.4rem]">
                {t("coursesTitle")}
              </h2>
              <p className="mt-5 text-[13px] leading-7 text-paper/55">{t("coursesDesc")}</p>
            </div>
            <Link
              href="/courses"
              className="shrink-0 border-b border-paper/30 pb-1 text-[11px] tracking-[0.2em] text-paper/80 transition-colors hover:border-gold hover:text-gold"
            >
              {tCommon("viewAll")} →
            </Link>
          </div>

          <div className="mt-14 divide-y divide-paper/15 border-y border-paper/15">
            {courses.slice(0, 3).map((course, index) => {
              const teacher = artistBySlug.get(course.teacherSlug);
              const openSession = course.sessions.find((session) => session.status === "open");
              return (
                <Link
                  key={course.slug}
                  href={`/courses/${course.slug}`}
                  className="group grid gap-3 py-7 md:grid-cols-12 md:items-center"
                >
                  <span className="font-serif text-[11px] tracking-[0.2em] text-paper/30 md:col-span-1">
                    0{index + 1}
                  </span>
                  <div className="md:col-span-5">
                    <h3 className="font-serif text-xl text-paper transition-colors group-hover:text-gold">
                      {course.name[typedLocale]}
                    </h3>
                    <p className="mt-2 text-[10px] tracking-[0.16em] text-paper/40">
                      {labelOf(subjectLabels, course.subject, locale)} ·{" "}
                      {labelOf(audienceLabels, course.audience, locale)} ·{" "}
                      {labelOf(formatLabels, course.format, locale)}
                    </p>
                  </div>
                  <p className="text-[12px] text-paper/55 md:col-span-3">
                    {teacher?.name[typedLocale]}
                  </p>
                  <p className="text-[12px] tabular-nums text-paper/55 md:col-span-2">
                    {openSession
                      ? `${tCommon("remaining")} ${openSession.capacity - openSession.enrolled}`
                      : tCommon("full")}
                  </p>
                  <span className="hidden justify-self-end text-paper/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-gold md:col-span-1 md:block">
                    →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            title={t("exhibitionsTitle")}
            description={t("exhibitionsDesc")}
            action={
              <Link
                href="/exhibitions"
                className="text-[11px] tracking-[0.2em] text-ink transition-colors hover:text-gold"
              >
                {tCommon("viewAll")} →
              </Link>
            }
          />
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {[...current, ...upcoming].slice(0, 2).map((exhibition) => (
              <ExhibitionCard key={exhibition.slug} exhibition={exhibition} locale={typedLocale} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink">
        <Media
          src={panoramaImage(tour.coverPrompt)}
          alt={tour.name[typedLocale]}
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/30" />
        <div className="container-page relative z-10 py-24 text-paper md:py-32">
          <p className="eyebrow mb-5 text-gold">{tNav("gallery")}</p>
          <h2 className="max-w-xl text-3xl leading-snug md:text-[2.6rem]">{t("galleryTitle")}</h2>
          <p className="mt-5 max-w-md text-[13px] leading-7 text-paper/60">{t("galleryDesc")}</p>
          <Link
            href={`/gallery/${tour.slug}`}
            className="mt-10 inline-block bg-paper px-8 py-3.5 text-[11px] tracking-[0.22em] text-ink transition-colors hover:bg-white"
          >
            {t("galleryTitle")} →
          </Link>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow mb-6">{tNav("news")}</p>
            <h2 className="text-3xl leading-snug md:text-[2.2rem]">{t("newsTitle")}</h2>
            <p className="mt-5 text-[13px] leading-7 text-stone">{t("newsDesc")}</p>
            <Link
              href="/news"
              className="mt-8 inline-block text-[11px] tracking-[0.2em] text-ink transition-colors hover:text-gold"
            >
              {tCommon("viewAll")} →
            </Link>
          </div>
          <div className="divide-y divide-line md:col-span-7 md:col-start-6">
            {latestNews.map((post) => (
              <div key={post.slug} className="py-7 first:pt-0">
                <NewsCard post={post} locale={typedLocale} compact />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-deep/50">
        <div className="container-page flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow mb-4">{tNav("contact")}</p>
            <h2 className="text-2xl md:text-[1.9rem]">{t("visitTitle")}</h2>
            <p className="mt-3 max-w-lg text-[13px] leading-7 text-stone">{t("visitDesc")}</p>
          </div>
          <div className="space-y-2 text-[12px] leading-6 text-stone">
            <p>{site.address[typedLocale]}</p>
            <p>{site.hours[typedLocale]}</p>
            <Link
              href="/contact"
              className="inline-block pt-3 text-[11px] tracking-[0.2em] text-ink transition-colors hover:text-gold"
            >
              {tNav("contact")} →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
