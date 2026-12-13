"use client";

import { useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { ArrowRight, X } from "lucide-react";
import { Media } from "./media";

export interface TourHotspot {
  artworkSlug: string;
  title: string;
  meta: string;
  image: string;
  href: string;
  yaw: number;
  pitch: number;
}

export interface TourSceneView {
  id: string;
  name: string;
  image: string;
  hotspots: TourHotspot[];
}

export function TourArtworkCard({
  hotspot,
  viewDetails,
  onClose,
}: {
  hotspot: TourHotspot;
  viewDetails: string;
  onClose: () => void;
}) {
  return (
    <div className="absolute bottom-4 right-4 z-20 w-[min(320px,80%)] bg-paper p-4 shadow-2xl">
      <button
        type="button"
        onClick={onClose}
        className="absolute right-3 top-3 text-stone hover:text-ink"
        aria-label="close"
      >
        <X className="h-3.5 w-3.5" />
      </button>
      <div className="flex gap-4">
        <div className="h-24 w-20 shrink-0 overflow-hidden bg-paper-deep">
          <Media src={hotspot.image} alt={hotspot.title} className="h-full w-full object-cover" />
        </div>
        <div className="min-w-0">
          <p className="font-serif text-[15px] leading-snug">{hotspot.title}</p>
          <p className="mt-1 text-[10px] tracking-[0.08em] text-stone">{hotspot.meta}</p>
          <Link
            href={hotspot.href}
            className="mt-3 inline-flex items-center gap-1 text-[10px] tracking-[0.14em] text-gold"
          >
            {viewDetails}
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function PanoramaViewer({
  scenes,
  labels,
}: {
  scenes: TourSceneView[];
  labels: { tips: string; fallback: string; viewDetails: string };
}) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [selected, setSelected] = useState<TourHotspot | null>(null);
  const dragRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const scene = scenes[sceneIndex];

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    dragRef.current = { x: event.clientX, y: event.clientY, ox: offset.x, oy: offset.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragRef.current) return;
    const dx = event.clientX - dragRef.current.x;
    const dy = event.clientY - dragRef.current.y;
    setOffset({
      x: Math.max(-18, Math.min(18, dragRef.current.ox + dx / 20)),
      y: Math.max(-8, Math.min(8, dragRef.current.oy + dy / 30)),
    });
  }

  function onPointerUp() {
    dragRef.current = null;
  }

  function goToScene(index: number) {
    setSceneIndex(index);
    setOffset({ x: 0, y: 0 });
    setSelected(null);
  }

  return (
    <div>
      <div
        className="relative aspect-[4/3] cursor-grab touch-none overflow-hidden bg-ink active:cursor-grabbing md:aspect-[16/9]"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div
          className="absolute inset-0 transition-transform duration-200 ease-out"
          style={{ transform: `translate(${offset.x}%, ${offset.y}%) scale(1.18)` }}
        >
          <Media
            src={scene.image}
            alt={scene.name}
            priority
            className="pointer-events-none h-full w-full select-none object-cover"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-ink/20" />

        {scene.hotspots.map((hotspot) => (
          <button
            key={hotspot.artworkSlug}
            type="button"
            onClick={() => setSelected(hotspot)}
            className="absolute z-10 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-paper/70 bg-ink/30 backdrop-blur-sm transition-transform hover:scale-110"
            style={{
              left: `${50 + hotspot.yaw * 18}%`,
              top: `${46 + hotspot.pitch * 20}%`,
            }}
            aria-label={hotspot.title}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-paper" />
          </button>
        ))}

        <p className="absolute bottom-4 left-4 z-10 max-w-md text-[10px] leading-5 tracking-[0.1em] text-paper/70">
          {labels.tips}
        </p>

        {selected ? (
          <TourArtworkCard
            hotspot={selected}
            viewDetails={labels.viewDetails}
            onClose={() => setSelected(null)}
          />
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {scenes.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goToScene(index)}
              className={
                index === sceneIndex
                  ? "border border-ink bg-ink px-4 py-2 text-[10px] tracking-[0.16em] text-paper"
                  : "border border-line px-4 py-2 text-[10px] tracking-[0.16em] text-stone transition-colors hover:border-ink hover:text-ink"
              }
            >
              {item.name}
            </button>
          ))}
        </div>
        <p className="text-[10px] tracking-[0.14em] text-mist">
          {sceneIndex + 1} / {scenes.length}
        </p>
      </div>
    </div>
  );
}
