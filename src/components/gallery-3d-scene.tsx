"use client";

import { useEffect, useMemo, useState } from "react";
import type { RefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import type { TourHotspot, TourSceneView } from "./panorama-viewer";

export interface DragState {
  x: number;
  y: number;
  moved: boolean;
}

const RADIUS = 6.5;
const WALL_H = 4.6;
const EYE_Y = 1.85;

const COLOR_WALL = "#e8e1d2";
const COLOR_CEILING = "#dfd8cb";
const COLOR_FRAME = "#211d18";
const COLOR_FRAME_HOVER = "#b98a2f";
const COLOR_BLANK = "#e6dfd0";
const COLOR_LABEL = "#f4eee1";
const COLOR_TEXT = "#211d18";

function makeLabelTexture(text: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const texture = new THREE.CanvasTexture(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) return texture;
  ctx.fillStyle = COLOR_LABEL;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "rgba(33, 29, 24, 0.3)";
  ctx.lineWidth = 2;
  ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);
  ctx.fillStyle = COLOR_TEXT;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  let size = 42;
  ctx.font = `500 ${size}px "Noto Serif SC", "Songti SC", "SimSun", serif`;
  while (ctx.measureText(text).width > canvas.width - 60 && size > 18) {
    size -= 4;
    ctx.font = `500 ${size}px "Noto Serif SC", "Songti SC", "SimSun", serif`;
  }
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 2);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Procedural oak floor: staggered planks with grain, drawn once at mount. */
function makeWoodFloorTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const texture = new THREE.CanvasTexture(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) return texture;

  let seed = 20261114;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const tones = ["#a97a4c", "#b5885a", "#9c6f45", "#c19a6b", "#b07f4f", "#a3743f"];
  const rows = 12;
  const rowH = size / rows;

  for (let r = 0; r < rows; r += 1) {
    ctx.fillStyle = tones[r % tones.length];
    ctx.fillRect(0, r * rowH, size, rowH);

    for (let g = 0; g < 46; g += 1) {
      const y = r * rowH + rand() * rowH;
      ctx.strokeStyle = `rgba(${60 + rand() * 40}, ${38 + rand() * 26}, ${18 + rand() * 16}, ${0.05 + rand() * 0.12})`;
      ctx.lineWidth = 0.6 + rand() * 1.6;
      ctx.beginPath();
      ctx.moveTo(0, y);
      const amp = 1.5 + rand() * 4;
      const freq = 0.006 + rand() * 0.01;
      const phase = rand() * Math.PI * 2;
      for (let x = 0; x <= size; x += 16) {
        ctx.lineTo(x, y + Math.sin(x * freq + phase) * amp);
      }
      ctx.stroke();
    }

    ctx.fillStyle = "rgba(52, 34, 20, 0.5)";
    ctx.fillRect(0, r * rowH, size, 2);
    const joints = 2 + Math.floor(rand() * 2);
    for (let j = 0; j < joints; j += 1) {
      ctx.fillRect(rand() * size, r * rowH, 2, rowH);
    }
  }

  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function useArtworkTexture(url: string) {
  const [state, setState] = useState<{ tex: THREE.Texture | null; failed: boolean }>({
    tex: null,
    failed: false,
  });

  useEffect(() => {
    let active = true;
    let loaded: THREE.Texture | null = null;
    setState({ tex: null, failed: false });
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    loader.load(
      url,
      (texture) => {
        if (!active) {
          texture.dispose();
          return;
        }
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = 8;
        loaded = texture;
        setState({ tex: texture, failed: false });
      },
      undefined,
      () => {
        if (active) setState({ tex: null, failed: true });
      },
    );
    return () => {
      active = false;
      loaded?.dispose();
    };
  }, [url]);

  return state;
}

function ArtworkFrame({
  hotspot,
  onSelect,
  dragRef,
}: {
  hotspot: TourHotspot;
  onSelect: (hotspot: TourHotspot) => void;
  dragRef: RefObject<DragState | null>;
}) {
  const { tex } = useArtworkTexture(hotspot.image);
  const [hovered, setHovered] = useState(false);
  const label = useMemo(() => makeLabelTexture(hotspot.title), [hotspot.title]);

  useEffect(() => () => label.dispose(), [label]);

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = "pointer";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  const height = 1.8;
  let aspect = 1.4;
  const image = tex?.image as { width?: number; height?: number } | undefined;
  if (image?.width && image?.height) {
    aspect = Math.min(2.05, Math.max(0.62, image.width / image.height));
  }
  const width = height * aspect;

  // Pull the frame off the curved wall so wide paintings do not sink into it.
  const outerHalf = (width + 0.16) / 2;
  const sag = RADIUS - Math.sqrt(Math.max(0.2, RADIUS * RADIUS - outerHalf * outerHalf));
  const radius = RADIUS - sag + 0.04;
  const x = radius * Math.sin(hotspot.yaw);
  const z = -radius * Math.cos(hotspot.yaw);
  // Hang each work on the wall's vertical centre line rather than at eye level.
  const y = WALL_H / 2 - hotspot.pitch * 1.5;

  return (
    <group position={[x, y, z]} rotation={[0, -hotspot.yaw, 0]}>
      <mesh
        onPointerOver={(event) => {
          event.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
        onClick={(event) => {
          event.stopPropagation();
          if (dragRef.current?.moved) return;
          onSelect(hotspot);
        }}
      >
        <boxGeometry args={[width + 0.16, height + 0.16, 0.07]} />
        <meshStandardMaterial
          color={hovered ? COLOR_FRAME_HOVER : COLOR_FRAME}
          metalness={0.35}
          roughness={0.45}
        />
      </mesh>
      <mesh position={[0, 0, 0.037]}>
        <planeGeometry args={[width + 0.05, height + 0.05]} />
        <meshBasicMaterial color="#fbf7ec" />
      </mesh>
      {/* The keyed material forces a fresh instance when the texture arrives: a
          reused material would keep the no-map shader program (three never
          recompiles on late `map` assignment) and R3F would reset the removed
          `color` prop to 0 (black). */}
      {tex ? (
        <mesh position={[0, 0, 0.039]}>
          <planeGeometry args={[width, height]} />
          <meshBasicMaterial key="img" map={tex} />
        </mesh>
      ) : (
        <mesh position={[0, 0, 0.039]}>
          <planeGeometry args={[width, height]} />
          <meshBasicMaterial key="blank" color={COLOR_BLANK} />
        </mesh>
      )}
      <mesh position={[0, -(height / 2) - 0.32, 0.014]}>
        <planeGeometry args={[1.1, 0.28]} />
        <meshBasicMaterial map={label} />
      </mesh>
    </group>
  );
}

function Room() {
  const floorTexture = useMemo(makeWoodFloorTexture, []);
  useEffect(() => () => floorTexture.dispose(), [floorTexture]);

  return (
    <>
      {/* The cylinder is centred on its own origin, so it must be lifted by half
          its height to span y=0..WALL_H; otherwise a gap opens below the ceiling. */}
      <mesh position={[0, WALL_H / 2, 0]}>
        <cylinderGeometry args={[RADIUS, RADIUS, WALL_H, 96, 1, true]} />
        <meshStandardMaterial color={COLOR_WALL} side={THREE.BackSide} roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[RADIUS, 96]} />
        <meshStandardMaterial map={floorTexture} metalness={0.05} roughness={0.62} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, WALL_H, 0]}>
        <circleGeometry args={[RADIUS, 96]} />
        <meshStandardMaterial color={COLOR_CEILING} roughness={1} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, WALL_H - 0.02, 0]}>
        <circleGeometry args={[1.7, 48]} />
        <meshBasicMaterial color="#f7f0dc" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.12, 0]}>
        <torusGeometry args={[RADIUS - 0.03, 0.075, 10, 140]} />
        <meshStandardMaterial color="#3a352d" roughness={0.6} />
      </mesh>
    </>
  );
}

function Rig({
  yawRef,
  pitchRef,
}: {
  yawRef: RefObject<number>;
  pitchRef: RefObject<number>;
}) {
  useFrame(({ camera }) => {
    camera.rotation.order = "YXZ";
    camera.rotation.y = yawRef.current;
    camera.rotation.x = pitchRef.current;
  });
  return null;
}

export default function Gallery3DScene({
  scene,
  yawRef,
  pitchRef,
  dragRef,
  onSelect,
}: {
  scene: TourSceneView;
  yawRef: RefObject<number>;
  pitchRef: RefObject<number>;
  dragRef: RefObject<DragState | null>;
  onSelect: (hotspot: TourHotspot) => void;
}) {
  return (
    <Canvas
      flat
      dpr={[1, 2]}
      camera={{ position: [0, EYE_Y, 0], fov: 62, near: 0.1, far: 80 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={[COLOR_CEILING]} />
      <Rig yawRef={yawRef} pitchRef={pitchRef} />
      <ambientLight intensity={1.1} />
      <pointLight
        position={[0, WALL_H - 0.6, 0]}
        intensity={60}
        distance={30}
        decay={1.6}
        color="#fff2d8"
      />
      <pointLight position={[0, 2.4, 0]} intensity={25} distance={22} decay={1.8} color="#ffe9c9" />
      <Room />
      {scene.hotspots.map((hotspot) => (
        <ArtworkFrame
          key={`${hotspot.artworkSlug}-${hotspot.yaw}-${hotspot.pitch}`}
          hotspot={hotspot}
          onSelect={onSelect}
          dragRef={dragRef}
        />
      ))}
    </Canvas>
  );
}
