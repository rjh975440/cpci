import { Link } from "@/i18n/navigation";
import { Media } from "./media";
import { portraitImage } from "@/lib/images";
import type { Artist, Locale } from "@/lib/types";

export function ArtistCard({ artist, locale }: { artist: Artist; locale: Locale }) {
  return (
    <Link href={`/artists/${artist.slug}`} className="group block">
      <div className="overflow-hidden bg-paper-deep">
        <div className="aspect-[3/4]">
          <Media
            src={portraitImage(artist.portraitPrompt)}
            alt={artist.name[locale]}
            sizes="(max-width: 768px) 50vw, 25vw"
            className="h-full w-full object-cover grayscale transition-all duration-[1200ms] ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
          />
        </div>
      </div>
      <div className="mt-4">
        <h3 className="font-serif text-lg transition-colors group-hover:text-gold">
          {artist.name[locale]}
        </h3>
        <p className="mt-1 text-[11px] tracking-[0.06em] text-stone">{artist.title[locale]}</p>
      </div>
    </Link>
  );
}
