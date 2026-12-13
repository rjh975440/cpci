import { Link } from "@/i18n/navigation";
import { Media } from "./media";
import { imageUrl } from "@/lib/images";
import { formatDateRange } from "@/lib/seo";
import { labelOf, tourTypeLabels } from "@/lib/labels";
import type { Exhibition, Locale } from "@/lib/types";

export function ExhibitionCard({
  exhibition,
  locale,
}: {
  exhibition: Exhibition;
  locale: Locale;
}) {
  return (
    <Link href={`/exhibitions/${exhibition.slug}`} className="group block">
      <div className="overflow-hidden bg-paper-deep">
        <div className="aspect-[3/2]">
          <Media
            src={imageUrl(exhibition.posterPrompt, "landscape_4_3")}
            alt={exhibition.title[locale]}
            sizes="(max-width: 768px) 100vw, 33vw"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
          />
        </div>
      </div>
      <div className="mt-5">
        <div className="flex items-center gap-3 text-[10px] tracking-[0.18em]">
          <span className="text-gold">{labelOf(tourTypeLabels, exhibition.type, locale)}</span>
          <span className="text-mist">
            {formatDateRange(exhibition.start, exhibition.end, locale)}
          </span>
        </div>
        <h3 className="mt-3 font-serif text-xl leading-snug transition-colors group-hover:text-gold">
          {exhibition.title[locale]}
        </h3>
        <p className="mt-2 text-[12px] tracking-[0.06em] text-stone">
          {exhibition.venue[locale]}
        </p>
      </div>
    </Link>
  );
}
