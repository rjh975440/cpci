"use client";

import { Globe } from "lucide-react";
import { routing } from "@/i18n/routing";

export function LocaleSwitch({
  locale,
  label,
  className,
}: {
  locale: string;
  label: string;
  className?: string;
}) {
  const targetLocale = routing.locales.find((item) => item !== locale) ?? routing.defaultLocale;

  function switchLocale() {
    const { pathname, search, hash } = window.location;
    const next = pathname.replace(
      new RegExp(`^/(${routing.locales.join("|")})`),
      `/${targetLocale}`,
    );
    window.location.href = `${next}${search}${hash}`;
  }

  return (
    <button type="button" onClick={switchLocale} className={className} aria-label={label}>
      <Globe className="h-3.5 w-3.5" strokeWidth={1.4} />
      {label}
    </button>
  );
}
