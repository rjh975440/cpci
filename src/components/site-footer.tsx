import { Link } from "@/i18n/navigation";
import { mainNav } from "@/lib/site";
import type { Locale } from "@/lib/types";

export function SiteFooter({
  locale,
  navLabels,
  labels,
  siteName,
  slogan,
  address,
  hours,
  phone,
  email,
  social,
}: {
  locale: Locale;
  navLabels: Record<string, string>;
  labels: { explore: string; contact: string; follow: string; copyright: string; privacy: string; terms: string; notice: string };
  siteName: string;
  slogan: string;
  address: string;
  hours: string;
  phone: string;
  email: string;
  social: { instagram: string; facebook: string; wechat: string };
}) {
  return (
    <footer className="border-t border-line bg-paper-deep/60">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <p className="font-serif text-xl tracking-[0.2em]">{siteName}</p>
          <p className="mt-3 text-[11px] uppercase tracking-[0.24em] text-gold">{slogan}</p>
          <p className="mt-8 max-w-sm text-sm leading-7 text-stone">
            {locale === "en"
              ? "A Singapore institution for the collection, study, teaching and exchange of Chinese painting and calligraphy."
              : "立足新加坡的华人书画机构，以收藏立院，以教学传艺，以交流连心。"}
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow mb-5">{labels.explore}</p>
          <ul className="space-y-3">
            {mainNav.slice(0, 5).map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className="text-[13px] text-stone transition-colors hover:text-ink"
                >
                  {navLabels[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="eyebrow mb-5">{labels.contact}</p>
          <address className="space-y-3 text-[13px] not-italic leading-6 text-stone">
            <p>{address}</p>
            <p>{hours}</p>
            <p>
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-ink">
                {phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${email}`} className="hover:text-ink">
                {email}
              </a>
            </p>
          </address>
          <div className="mt-6 flex gap-5 text-[11px] tracking-[0.14em] text-stone">
            <a href={social.instagram} className="hover:text-ink" rel="noreferrer noopener" target="_blank">
              Instagram
            </a>
            <a href={social.facebook} className="hover:text-ink" rel="noreferrer noopener" target="_blank">
              Facebook
            </a>
            <span>WeChat {social.wechat}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-line/70">
        <div className="container-page flex flex-col gap-3 py-6 text-[11px] tracking-[0.04em] text-mist md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 {labels.copyright} · UEN 199801234K
          </p>
          <p>{labels.notice}</p>
        </div>
      </div>
    </footer>
  );
}
