import { Link } from "@/i18n/navigation";
import { mainNav } from "@/lib/site";
import { MobileNav } from "./mobile-nav";
import { LocaleSwitch } from "./locale-switch";
import { NavLink } from "./nav-link";

/** Transparent version of the academy wordmark, served from /public. */
export const SITE_LOGO_SRC = "/logo.png";

export interface NavItem {
  key: string;
  href: string;
  label: string;
}

export function SiteHeader({
  locale,
  siteName,
  siteNameEn,
  items,
  switchLabel,
  menuLabel,
  closeLabel,
}: {
  locale: string;
  siteName: string;
  siteNameEn: string;
  items: NavItem[];
  switchLabel: string;
  menuLabel: string;
  closeLabel: string;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper shadow-[0_1px_0_rgba(0,0,0,0.04)]">
      <div className="container-page flex h-[72px] items-center justify-between gap-6 md:h-20">
        <Link href="/" className="group flex shrink-0 items-center leading-none" aria-label={siteName}>
          <img
            src={SITE_LOGO_SRC}
            alt={siteName}
            className="h-10 w-auto object-contain md:h-12"
            decoding="async"
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {items.map((item) => (
            <NavLink key={item.key} href={item.href} label={item.label} />
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LocaleSwitch
            locale={locale}
            label={switchLabel}
            className="hidden items-center gap-1.5 text-[11px] tracking-[0.14em] text-stone transition-colors hover:text-ink sm:flex"
          />
          <MobileNav
            items={items}
            siteName={siteName}
            switchLabel={switchLabel}
            menuLabel={menuLabel}
            closeLabel={closeLabel}
            locale={locale}
          />
        </div>
      </div>
    </header>
  );
}

export function navItemsFrom(labels: Record<string, string>): NavItem[] {
  return mainNav.map((item) => ({ key: item.key, href: item.href, label: labels[item.key] }));
}
