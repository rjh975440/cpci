import { Link } from "@/i18n/navigation";
import { Media } from "./media";
import { imageUrl } from "@/lib/images";
import { formatDate } from "@/lib/seo";
import { newsCategoryLabels, labelOf } from "@/lib/labels";
import type { Locale, NewsPost } from "@/lib/types";

export function NewsCard({
  post,
  locale,
  compact = false,
}: {
  post: NewsPost;
  locale: Locale;
  compact?: boolean;
}) {
  return (
    <Link href={`/news/${post.slug}`} className="group flex gap-5">
      {compact ? null : (
        <div className="hidden w-40 shrink-0 overflow-hidden bg-paper-deep sm:block">
          <div className="aspect-[4/3]">
            <Media
              src={imageUrl(post.coverPrompt, "landscape_4_3")}
              alt={post.title[locale]}
              sizes="160px"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </div>
        </div>
      )}
      <div className="min-w-0">
        <div className="flex items-center gap-3 text-[10px] tracking-[0.16em] text-mist">
          <span className="text-gold">{labelOf(newsCategoryLabels, post.category, locale)}</span>
          <span>{formatDate(post.date, locale)}</span>
        </div>
        <h3 className="mt-2.5 font-serif text-lg leading-snug text-ink transition-colors group-hover:text-gold md:text-xl">
          {post.title[locale]}
        </h3>
        <p className="mt-2 line-clamp-2 text-[13px] leading-6 text-stone">
          {post.excerpt[locale]}
        </p>
      </div>
    </Link>
  );
}
