"use client";

import { useEffect, useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { Media } from "./media";

export function ArtworkViewer({
  src,
  alt,
  hint,
  label,
}: {
  src: string;
  alt: string;
  hint: string;
  label: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative block w-full cursor-zoom-in overflow-hidden bg-paper-deep"
        aria-label={label}
      >
        <div className="aspect-[4/5] md:aspect-[3/4]">
          <Media
            src={src}
            alt={alt}
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="h-full w-full object-contain transition-transform duration-[1400ms] ease-out group-hover:scale-[1.02]"
          />
        </div>
        <span className="absolute bottom-4 right-4 flex items-center gap-2 bg-ink/80 px-3 py-2 text-[10px] tracking-[0.16em] text-paper opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
          <ZoomIn className="h-3.5 w-3.5" strokeWidth={1.4} />
          {label}
        </span>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-[70] flex flex-col bg-ink/97 px-4 py-4 md:px-10 md:py-8"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
        >
          <div className="flex items-center justify-between pb-4">
            <p className="max-w-xl text-[11px] leading-5 tracking-[0.08em] text-paper/60">
              {hint}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-10 w-10 items-center justify-center text-paper/80 transition-colors hover:text-paper"
              aria-label={label}
            >
              <X className="h-5 w-5" strokeWidth={1.4} />
            </button>
          </div>
          <div className="flex flex-1 items-center justify-center overflow-auto">
            <Media
              src={src}
              alt={alt}
              priority
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
