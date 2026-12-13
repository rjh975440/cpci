import { Link } from "@/i18n/navigation";
import { Media } from "./media";
import { imageUrl } from "@/lib/images";
import type { Course, Locale } from "@/lib/types";
import { audienceLabels, formatLabels, labelOf, subjectLabels } from "@/lib/labels";

export function CourseCard({
  course,
  locale,
  teacherName,
  remainingLabel,
  seatsLabel,
}: {
  course: Course;
  locale: Locale;
  teacherName: string;
  remainingLabel: string;
  seatsLabel: string;
}) {
  const openSession = course.sessions.find((session) => session.status === "open");
  const remaining = openSession ? openSession.capacity - openSession.enrolled : 0;

  return (
    <Link href={`/courses/${course.slug}`} className="group flex flex-col">
      <div className="overflow-hidden bg-paper-deep">
        <div className="aspect-[16/10]">
          <Media
            src={course.image || imageUrl(course.imagePrompt, "landscape_4_3")}
            alt={course.name[locale]}
            sizes="(max-width: 768px) 100vw, 33vw"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
          />
        </div>
      </div>
      <div className="mt-5 flex flex-1 flex-col">
        <p className="text-[10px] tracking-[0.2em] text-gold">
          {labelOf(subjectLabels, course.subject, locale)} ·{" "}
          {labelOf(audienceLabels, course.audience, locale)} ·{" "}
          {labelOf(formatLabels, course.format, locale)}
        </p>
        <h3 className="mt-3 font-serif text-xl leading-snug transition-colors group-hover:text-gold">
          {course.name[locale]}
        </h3>
        <p className="mt-3 line-clamp-2 text-[13px] leading-6 text-stone">
          {course.summary[locale]}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-line pt-4 text-[11px] tracking-[0.06em] text-stone">
          <span>{teacherName}</span>
          <span>
            {openSession ? `${remainingLabel} ${remaining} ${seatsLabel}` : course.tuition}
          </span>
        </div>
      </div>
    </Link>
  );
}
