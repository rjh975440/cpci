import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { EnrollForm, type EnrollLabels } from "./enroll-form";
import { getCms } from "@/lib/cms";
import { formatDateRange, pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const ensureStatic = "force-dynamic";

export async function generateStaticParams() {
  const { courses } = await getCms();
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/courses/[slug]/enroll">) {
  const { locale, slug } = await params;
  const { courses } = await getCms();
  const course = courses.find((item) => item.slug === slug);
  if (!course) return {};
  const t = await getTranslations({ locale, namespace: "courses" });
  const typedLocale = locale as Locale;
  return pageMetadata({
    locale,
    path: `/courses/${slug}/enroll`,
    title: `${t("enrollTitle")} · ${course.name[typedLocale]}`,
    description: t("enrollDesc"),
  });
}

export default async function EnrollPage({
  params,
}: PageProps<"/[locale]/courses/[slug]/enroll">) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const { courses } = await getCms();
  const course = courses.find((item) => item.slug === slug);
  if (!course) notFound();

  const t = await getTranslations("courses");
  const tCommon = await getTranslations("common");

  const labels: EnrollLabels = {
    name: t("formName"),
    age: t("formAge"),
    level: t("formLevel"),
    levelOptions: t("formLevelOptions"),
    contact: t("formContact"),
    phone: t("formPhone"),
    email: t("formEmail"),
    session: t("formSession"),
    type: t("formType"),
    note: t("formNote"),
    guardian: t("formGuardian"),
    privacy: t("formPrivacy"),
    submit: t("formSubmit"),
    submitting: tCommon("submitting"),
    success: t("formSuccess"),
    enroll: tCommon("enroll"),
    trial: tCommon("trial"),
  };

  return (
    <>
      <section className="section-y">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">{course.name[typedLocale]}</p>
            <h1 className="mt-4 text-[2.2rem] leading-tight md:text-[2.8rem]">{t("enrollTitle")}</h1>
            <p className="mt-5 max-w-xl text-[13px] leading-8 text-stone">{t("enrollDesc")}</p>

            <div className="mt-12">
              <Suspense fallback={<div className="h-80 bg-paper-deep/40" />}>
                <EnrollForm
                  courseSlug={course.slug}
                  labels={labels}
                  sessions={course.sessions.map((session) => ({
                    id: session.id,
                    label: `${session.name[typedLocale]} · ${formatDateRange(
                      session.start,
                      session.end,
                      locale,
                    )}`,
                    full: session.status === "full",
                  }))}
                  initialSession={undefined}
                />
              </Suspense>
            </div>
            <p className="mt-8 text-[11px] leading-6 text-mist">{t("trialNote")}</p>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border border-line p-6">
              <p className="text-[10px] tracking-[0.2em] text-gold">{t("sessions")}</p>
              <div className="mt-5 space-y-5">
                {course.sessions.map((session) => {
                  const remaining = session.capacity - session.enrolled;
                  return (
                    <div key={session.id} className="border-b border-line pb-5 last:border-0 last:pb-0">
                      <p className="font-serif text-base">{session.name[typedLocale]}</p>
                      <p className="mt-1 text-[11px] leading-6 text-stone">
                        {formatDateRange(session.start, session.end, locale)}
                      </p>
                      <p className="text-[11px] leading-6 text-stone">{session.time[typedLocale]}</p>
                      <p className="mt-1 text-[10px] tracking-[0.1em] text-gold">
                        {session.status === "full"
                          ? tCommon("full")
                          : `${tCommon("remaining")} ${remaining} ${tCommon("seats")}`}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="mt-6 text-[11px] leading-6 text-mist">
              <p>{t("tuition")}</p>
              <p className="mt-1 font-serif text-lg text-ink">{course.tuition}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
