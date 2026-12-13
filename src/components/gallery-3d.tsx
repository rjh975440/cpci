"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import {
  PanoramaViewer,
  TourArtworkCard,
  type TourHotspot,
  type TourSceneView,
} from "./panorama-viewer";
import type { DragState } from "./gallery-3d-scene";

const Gallery3DScene = dynamic(() => import("./gallery-3d-scene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-ink">
      <p className="text-[10px] tracking-[0.24em] text-paper/50">LOADING…</p>
    </div>
  ),
});

function webglSupported(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

const YAW_SPEED = 0.0036;
const PITCH_SPEED = 0.0022;
const PITCH_MIN = -0.32;
const PITCH_MAX = 0.3;

export function Gallery3DViewer({
  scenes,
  labels,
}: {
  scenes: TourSceneView[];
  labels: {
    tips: string;
    tips3d: string;
    fallback: string;
    viewDetails: string;
    fullscreen: string;
    exitFullscreen: string;
  };
}) {
  const [mode, setMode] = useState<"checking" | "3d" | "flat">("checking");
  const [sceneIndex, setSceneIndex] = useState(0);
  const [selected, setSelected] = useState<TourHotspot | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const yawRef = useRef(0);
  const pitchRef = useRef(0);
  const dragRef = useRef<DragState | null>(null);

  const scene = scenes[sceneIndex];

  useEffect(() => {
    setMode(webglSupported() ? "3d" : "flat");
  }, []);

  useEffect(() => {
    const onChange = () => setIsFullscreen(document.fullscreenElement === viewportRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  async function toggleFullscreen() {
    const viewport = viewportRef.current;
    if (!viewport) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await viewport.requestFullscreen();
      }
    } catch {
      // Browsers that refuse element fullscreen simply keep the inline viewport.
    }
  }

  const onWindowMove = useCallback((event: PointerEvent) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
    yawRef.current += dx * YAW_SPEED;
    pitchRef.current = Math.max(
      PITCH_MIN,
      Math.min(PITCH_MAX, pitchRef.current + dy * PITCH_SPEED),
    );
    drag.x = event.clientX;
    drag.y = event.clientY;
  }, []);

  const onWindowUp = useCallback(() => {
    window.removeEventListener("pointermove", onWindowMove);
    window.removeEventListener("pointerup", onWindowUp);
    window.removeEventListener("pointercancel", onWindowUp);
  }, [onWindowMove]);

  useEffect(() => {
    return () => {
      window.removeEventListener("pointermove", onWindowMove);
      window.removeEventListener("pointerup", onWindowUp);
      window.removeEventListener("pointercancel", onWindowUp);
    };
  }, [onWindowMove, onWindowUp]);

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    dragRef.current = { x: event.clientX, y: event.clientY, moved: false };
    window.addEventListener("pointermove", onWindowMove);
    window.addEventListener("pointerup", onWindowUp);
    window.addEventListener("pointercancel", onWindowUp);
  }

  function goToScene(index: number) {
    setSceneIndex(index);
    setSelected(null);
    yawRef.current = 0;
    pitchRef.current = 0;
  }

  if (mode === "flat") {
    return <PanoramaViewer scenes={scenes} labels={labels} />;
  }

  return (
    <div>
      <div
        ref={viewportRef}
        className={
          isFullscreen
            ? "relative h-screen w-screen overflow-hidden bg-ink"
            : "relative aspect-[4/3] overflow-hidden bg-ink md:aspect-[16/9]"
        }
      >
        <div
          className="absolute inset-0 touch-none cursor-grab active:cursor-grabbing"
          onPointerDown={onPointerDown}
          role="application"
          aria-label="3D 展厅视口，按住拖拽可环视展厅"
        >
          {mode === "3d" ? (
            <Gallery3DScene
              scene={scene}
              yawRef={yawRef}
              pitchRef={pitchRef}
              dragRef={dragRef}
              onSelect={setSelected}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <p className="text-[10px] tracking-[0.24em] text-paper/50">LOADING…</p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? labels.exitFullscreen : labels.fullscreen}
          title={isFullscreen ? labels.exitFullscreen : labels.fullscreen}
          className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-paper/25 bg-ink/55 text-paper backdrop-blur transition-colors hover:bg-ink/80"
        >
          {isFullscreen ? (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
            </svg>
          ) : (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
            </svg>
          )}
        </button>

        <p className="pointer-events-none absolute bottom-4 left-4 z-10 max-w-md text-[10px] leading-5 tracking-[0.1em] text-paper/70">
          {labels.tips3d}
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
