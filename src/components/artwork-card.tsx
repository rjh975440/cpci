import { Link } from "@/i18n/navigation";
import { Media } from "./media";
import { artworkImage } from "@/lib/images";
import type { Artwork } from "@/lib/types";
import type { Locale } from "@/lib/types";

export function ArtworkCard({
  artwork,
  locale,
  artistName,
  gradeLabel,
  priority = false,
}: {
  artwork: Artwork;
  locale: Locale;
  artistName: string;
  gradeLabel: string;
  priority?: boolean;
}) {
  const title = artwork.title[locale];
  return (
    <Link href={`/collection/${artwork.slug}`} className="group block">
      <div className="relative overflow-hidden bg-paper-deep">
        <div className="aspect-[4/5]">
          <Media
            src={artwork.image || artworkImage(artwork.imagePrompt)}
            alt={`${title} — ${artistName}`}
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
          />
        </div>
        <span className="absolute left-4 top-4 bg-paper/85 px-2.5 py-1 text-[9px] tracking-[0.18em] text-ink backdrop-blur-sm">
          {gradeLabel}
        </span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate font-serif text-lg text-ink transition-colors group-hover:text-gold">
            {title}
          </h3>
          <p className="mt-1.5 text-[11px] tracking-[0.08em] text-stone">
            {artistName} · {artwork.year}
          </p>
        </div>
        <span className="mt-1 shrink-0 text-[10px] tabular-nums tracking-[0.12em] text-mist">
          {artwork.dimensions}
        </span>
      </div>
    </Link>
  );
}
