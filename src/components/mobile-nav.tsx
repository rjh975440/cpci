"use client";

import { useEffect, useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import type { NavItem } from "./site-header";
import { SITE_LOGO_SRC } from "./site-header";

export function MobileNav({
  items,
  siteName,
  switchLabel,
  menuLabel,
  closeLabel,
  locale,
}: {
  items: NavItem[];
  siteName: string;
  switchLabel: string;
  menuLabel: string;
  closeLabel: string;
  locale: string;
}) {
  const [open, setOpen] = useState(false);
  const targetLocale = routing.locales.find((item) => item !== locale) ?? routing.defaultLocale;

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function switchLocale() {
    const { pathname, search, hash } = window.location;
    const next = pathname.replace(new RegExp(`^/(${routing.locales.join("|")})`), `/${targetLocale}`);
    window.location.href = `${next}${search}${hash}`;
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-10 w-10 items-center justify-center text-ink lg:hidden"
        aria-label={menuLabel}
      >
        <Menu className="h-5 w-5" strokeWidth={1.4} />
      </button>

      {open ? (
        <div className="fixed inset-0 z-[60] flex flex-col bg-paper lg:hidden">
          <div className="container-page flex h-[72px] items-center justify-between">
            <Link href="/" className="flex items-center" aria-label={siteName}>
              <img
                src={SITE_LOGO_SRC}
                alt={siteName}
                className="h-9 w-auto object-contain"
                decoding="async"
              />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-10 w-10 items-center justify-center"
              aria-label={closeLabel}
            >
              <X className="h-5 w-5" strokeWidth={1.4} />
            </button>
          </div>
          <nav className="container-page flex flex-1 flex-col justify-center gap-1 pb-24">
            {items.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/70 py-4 font-serif text-[22px] tracking-[0.12em] text-ink"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={switchLocale}
              className="mt-8 flex items-center gap-2 text-xs tracking-[0.2em] text-gold"
            >
              <Globe className="h-4 w-4" strokeWidth={1.4} />
              {switchLabel}
            </button>
          </nav>
        </div>
      ) : null}
    </>
  );
}
