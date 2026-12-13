import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/page-hero";
import { CourseCard } from "@/components/course-card";
import { getCms } from "@/lib/cms";
import { audienceLabels, formatLabels, labelOf, subjectLabels } from "@/lib/labels";
import { pageMetadata } from "@/lib/seo";
import type { Course, Locale } from "@/lib/types";

function filterHref(current: Record<string, string | undefined>, key: string, value?: string) {
  const next = { ...current, [key]: value };
  const params = new URLSearchParams();
  Object.entries(next).forEach(([paramKey, paramValue]) => {
    if (paramValue) params.set(paramKey, paramValue);
  });
  const qs = params.toString();
  return qs ? `/courses?${qs}` : "/courses";
}

export async function generateMetadata({ params }: PageProps<"/[locale]/courses">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "courses" });
  return pageMetadata({
    locale,
    path: "/courses",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function CoursesPage({
  params,
  searchParams,
}: PageProps<"/[locale]/courses">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("courses");
  const { site } = await getCms();

  return (
    <>
      <PageHero
        eyebrow="Education"
        title={site.sectionTexts.courses?.title?.[locale as Locale] || t("title")}
        description={site.sectionTexts.courses?.description?.[locale as Locale] || t("subtitle")}
        image={site.banners.courses}
      />
      <Suspense fallback={<CoursesSkeleton />}>
        <CourseResults locale={locale as Locale} searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function CourseResults({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: PageProps<"/[locale]/courses">["searchParams"];
}) {
  const t = await getTranslations("courses");
  const tCommon = await getTranslations("common");
  const { courses, artists } = await getCms();
  const sp = await searchParams;
  const current: Record<string, string | undefined> = {
    subject: typeof sp.subject === "string" ? sp.subject : undefined,
    audience: typeof sp.audience === "string" ? sp.audience : undefined,
    format: typeof sp.format === "string" ? sp.format : undefined,
  };

  const results = courses.filter((course) => {
    if (current.subject && course.subject !== current.subject) return false;
    if (current.audience && course.audience !== current.audience) return false;
    if (current.format && course.format !== current.format) return false;
    return true;
  });

  return (
    <section className="section-y">
      <div className="container-page">
        <div className="mb-10 flex items-center justify-between border-b border-line pb-6">
          <p className="text-[11px] tracking-[0.14em] text-stone">
            {results.length} {tCommon("results")}
          </p>
          {Object.values(current).some(Boolean) ? (
            <Link href="/courses" className="text-[11px] tracking-[0.14em] text-gold">
              {tCommon("reset")}
            </Link>
          ) : null}
        </div>
        <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-14">
          <aside className="space-y-8">
            <FilterGroup
              label={t("filterSubject")}
              map={subjectLabels}
              paramKey="subject"
              locale={locale}
              allLabel={tCommon("all")}
              current={current}
            />
            <FilterGroup
              label={t("filterAudience")}
              map={audienceLabels}
              paramKey="audience"
              locale={locale}
              allLabel={tCommon("all")}
              current={current}
            />
            <FilterGroup
              label={t("filterFormat")}
              map={formatLabels}
              paramKey="format"
              locale={locale}
              allLabel={tCommon("all")}
              current={current}
            />
          </aside>
          <div>
            {results.length === 0 ? (
              <div className="border border-dashed border-line py-24 text-center">
                <p className="text-sm text-stone">{tCommon("empty")}</p>
              </div>
            ) : (
              <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
                {results.map((course: Course) => (
                  <CourseCard
                    key={course.slug}
                    course={course}
                    locale={locale}
                    teacherName={
                      artists.find((artist) => artist.slug === course.teacherSlug)?.name[locale] ??
                      ""
                    }
                    remainingLabel={tCommon("remaining")}
                    seatsLabel={tCommon("seats")}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function FilterGroup({
  label,
  map,
  paramKey,
  locale,
  allLabel,
  current,
}: {
  label: string;
  map: Record<string, { zh: string; en: string }>;
  paramKey: string;
  locale: Locale;
  allLabel: string;
  current: Record<string, string | undefined>;
}) {
  const active = current[paramKey];

  return (
    <div>
      <p className="mb-3 text-[10px] tracking-[0.2em] text-mist">{label}</p>
      <ul className="space-y-2">
        <li>
          <Link
            href={filterHref(current, paramKey, undefined)}
            className={
              active
                ? "text-[13px] text-stone transition-colors hover:text-ink"
                : "text-[13px] text-ink underline decoration-gold decoration-1 underline-offset-4"
            }
          >
            {allLabel}
          </Link>
        </li>
        {Object.entries(map).map(([value, text]) => (
          <li key={value}>
            <Link
              href={filterHref(current, paramKey, value)}
              className={
                active === value
                  ? "text-[13px] text-ink underline decoration-gold decoration-1 underline-offset-4"
                  : "text-[13px] text-stone transition-colors hover:text-ink"
              }
            >
              {labelOf(map, value, locale)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CoursesSkeleton() {
  return (
    <section className="section-y">
      <div className="container-page grid gap-10 lg:grid-cols-[220px_1fr]">
        <div className="space-y-3">
          {Array.from({ length: 9 }).map((_, index) => (
            <div key={index} className="h-3 w-24 bg-paper-deep" />
          ))}
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index}>
              <div className="aspect-[16/10] bg-paper-deep" />
              <div className="mt-4 h-4 w-2/3 bg-paper-deep" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
