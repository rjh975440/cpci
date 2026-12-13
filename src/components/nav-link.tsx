"use client";

import clsx from "clsx";

import { Link, usePathname } from "@/i18n/navigation";

/**
 * Top navigation link that highlights the section currently being viewed.
 * `usePathname` from next-intl returns the path without the locale prefix, so
 * it can be compared against the configured nav hrefs directly.
 */
export function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active =
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={clsx(
        "link-underline text-[13px] tracking-[0.08em] transition-colors",
        active ? "text-gold" : "text-stone hover:text-ink",
      )}
    >
      {label}
    </Link>
  );
}
