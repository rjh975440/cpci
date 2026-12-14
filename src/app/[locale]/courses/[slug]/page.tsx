import type { Metadata } from "next";
import type { WithContext, Course as CourseSchema } from "schema-dts";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Media } from "@/components/media";
import { JsonLd } from "@/components/json-ld";
import { getCms } from "@/lib/cms";
import { audienceLabels, formatLabels, labelOf, subjectLabels } from "@/lib/labels";
import { imageUrl } from "@/lib/images";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const ensureStatic = "force-dynamic";

export async function generateStaticParams() {
  const { courses } = await getCms();
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/courses/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const { courses } = await getCms();
  const course = courses.find((item) => item.slug === slug);
  if (!course) return {};
  const typedLocale = locale as Locale;
  return pageMetadata({
    locale,
    path: `/courses/${slug}`,
    title: course.name[typedLocale],
    description: course.summary[typedLocale],
    image: course.image || imageUrl(course.imagePrompt, "landscape_4_3"),
    type: "article",
  });
}

export default async function CoursePage({ params }: PageProps<"/[locale]/courses/[slug]">) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const { courses, artists, site } = await getCms();
  const course = courses.find((item) => item.slug === slug);
  if (!course) notFound();
  const teacher = artists.find((item) => item.slug === course.teacherSlug);

  const t = await getTranslations("courses");
  const tCommon = await getTranslations("common");
  const openSessions = course.sessions.filter((session) => session.status !== "closed");

  const jsonLd: WithContext<CourseSchema> = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name[typedLocale],
    description: course.summary[typedLocale],
    url: absoluteUrl(locale, `/courses/${course.slug}`),
    provider: {
      "@type": "Organization",
      name: site.name[typedLocale],
      sameAs: site.url,
    },
    inLanguage: typedLocale === "en" ? "en-SG" : "zh-Hans",
    offers: openSessions.map((session) => ({
      "@type": "Offer" as const,
      category: typedLocale === "en" ? "Paid" : "付费",
      price: session.fee.replace(/[^\d.]/g, ""),
      priceCurrency: "SGD",
      availability:
        session.status === "open"
          ? ("https://schema.org/InStock" as const)
          : ("https://schema.org/SoldOut" as const),
    })),
    hasCourseInstance: openSessions.map((session) => ({
      "@type": "CourseInstance" as const,
      name: session.name[typedLocale],
      courseMode: course.format === "online" ? "online" : "onsite",
      startDate: session.start,
      endDate: session.end,
      location: {
        "@type": "Place",
        name: session.venue[typedLocale],
        address: site.address[typedLocale],
      },
    })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="pb-16 pt-10 md:pb-20 md:pt-14">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="overflow-hidden bg-paper-deep">
              <div className="aspect-[16/10]">
                <Media
                  src={course.image || imageUrl(course.imagePrompt, "landscape_4_3")}
                  alt={course.name[typedLocale]}
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-12">
              <h2 className="text-[11px] tracking-[0.24em] text-gold">{t("goals")}</h2>
              <ul className="mt-5 space-y-3">
                {course.goals.map((goal) => (
                  <li key={goal.zh} className="flex gap-3 text-[13px] leading-7 text-stone">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    {goal[typedLocale]}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12">
              <h2 className="text-[11px] tracking-[0.24em] text-gold">{t("outline")}</h2>
              <ol className="mt-5 divide-y divide-line border-y border-line">
                {course.outline.map((item, index) => (
                  <li key={item.title.zh} className="grid gap-2 py-5 md:grid-cols-[36px_1fr]">
                    <span className="font-serif text-[11px] tracking-[0.18em] text-mist">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-base">{item.title[typedLocale]}</h3>
                      <p className="mt-1.5 text-[13px] leading-7 text-stone">
                        {item.desc[typedLocale]}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-12">
              <h2 className="text-[11px] tracking-[0.24em] text-gold">{t("materials")}</h2>
              <p className="mt-5 text-[13px] leading-8 text-stone">
                {course.materials[typedLocale]}
              </p>
            </div>

            <div className="mt-12">
              <h2 className="text-[11px] tracking-[0.24em] text-gold">{t("faq")}</h2>
              <div className="mt-5 divide-y divide-line border-y border-line">
                {course.faq.map((item) => (
                  <details key={item.q.zh} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-base">
                      {item.q[typedLocale]}
                      <span className="text-gold transition-transform duration-300 group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-[13px] leading-7 text-stone">{item.a[typedLocale]}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">
                {labelOf(subjectLabels, course.subject, locale)} ·{" "}
                {labelOf(audienceLabels, course.audience, locale)}
              </p>
              <h1 className="mt-4 font-serif text-[2.2rem] leading-tight tracking-[0.04em] md:text-[2.8rem]">
                {course.name[typedLocale]}
              </h1>
              <p className="mt-5 text-[13px] leading-8 text-stone">{course.summary[typedLocale]}</p>

              <dl className="mt-8 divide-y divide-line border-y border-line">
                <div className="flex justify-between py-3.5">
                  <dt className="text-[11px] tracking-[0.1em] text-mist">{t("teacher")}</dt>
                  <dd className="text-[13px] text-ink-soft">
                    {teacher ? (
                      <Link href={`/artists/${teacher.slug}`} className="hover:text-gold">
                        {teacher.name[typedLocale]}
                      </Link>
                    ) : (
                      "—"
                    )}
                  </dd>
                </div>
                <div className="flex justify-between py-3.5">
                  <dt className="text-[11px] tracking-[0.1em] text-mist">{t("format")}</dt>
                  <dd className="text-[13px] text-ink-soft">
                    {labelOf(formatLabels, course.format, locale)}
                  </dd>
                </div>
                <div className="flex justify-between py-3.5">
                  <dt className="text-[11px] tracking-[0.1em] text-mist">{t("tuition")}</dt>
                  <dd className="text-[13px] text-ink-soft">{course.tuition}</dd>
                </div>
              </dl>

              <div className="mt-10">
                <h2 className="text-[11px] tracking-[0.24em] text-gold">{t("sessions")}</h2>
                <div className="mt-4 space-y-4">
                  {openSessions.length === 0 ? (
                    <p className="text-[13px] text-stone">{t("noSession")}</p>
                  ) : (
                    openSessions.map((session) => {
                      const remaining = session.capacity - session.enrolled;
                      const full = session.status === "full" || remaining <= 0;
                      return (
                        <div key={session.id} className="border border-line p-5">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="font-serif text-base">{session.name[typedLocale]}</p>
                              <p className="mt-1 text-[11px] tracking-[0.06em] text-stone">
                                {session.start} — {session.end}
                              </p>
                            </div>
                            <span
                              className={
                                full
                                  ? "shrink-0 text-[10px] tracking-[0.14em] text-mist"
                                  : "shrink-0 text-[10px] tracking-[0.14em] text-gold"
                              }
                            >
                              {full
                                ? tCommon("full")
                                : `${tCommon("remaining")} ${remaining} ${tCommon("seats")}`}
                            </span>
                          </div>
                          <div className="mt-3 space-y-1 text-[12px] leading-6 text-stone">
                            <p>{session.time[typedLocale]}</p>
                            <p>{session.venue[typedLocale]}</p>
                            <p>
                              {t("deadline")}: {session.deadline}
                            </p>
                          </div>
                          <Link
                            href={`/courses/${course.slug}/enroll?session=${session.id}`}
                            className={
                              full
                                ? "mt-4 inline-block text-[11px] tracking-[0.16em] text-mist"
                                : "mt-4 inline-block bg-ink px-6 py-2.5 text-[11px] tracking-[0.16em] text-paper transition-colors hover:bg-ink-soft"
                            }
                          >
                            {full ? tCommon("trial") : tCommon("enroll")}
                          </Link>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-line bg-paper-deep/40 py-16">
        <div className="container-page">
          <h2 className="text-2xl">{t("title")}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {courses
              .filter((item) => item.slug !== course.slug)
              .slice(0, 3)
              .map((item) => (
                <Link
                  key={item.slug}
                  href={`/courses/${item.slug}`}
                  className="group border-t border-line pt-4"
                >
                  <p className="text-[10px] tracking-[0.16em] text-gold">
                    {labelOf(subjectLabels, item.subject, locale)}
                  </p>
                  <p className="mt-2 font-serif text-lg transition-colors group-hover:text-gold">
                    {item.name[typedLocale]}
                  </p>
                  <p className="mt-1 text-[12px] text-stone">{item.tuition}</p>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
