import type { VirtualTour } from "../types";

export const tours: VirtualTour[] = [
  {
    slug: "main-gallery",
    name: { zh: "主展厅：年度典藏", en: "Main Gallery: Annual Collection" },
    coverPrompt:
      "Wide interior photograph of a quiet Chinese art gallery, dark timber floor, white walls with hanging scrolls, spotlighting, a bench in the centre, serene museum atmosphere",
    scenes: [
      {
        id: "entrance",
        name: { zh: "展厅入口", en: "Entrance" },
        imagePrompt:
          "360 equirectangular panorama of a minimal Chinese art gallery entrance, white walls, dark timber floor, a large hanging ink landscape ahead, warm spotlights, no people",
        hotspots: [
          { artworkSlug: "mist-over-nanyang", yaw: 0, pitch: 0 },
          { artworkSlug: "su-shi-lyrics-scroll", yaw: 1.4, pitch: 0 },
        ],
      },
      {
        id: "ink-room",
        name: { zh: "水墨厅", en: "Ink Room" },
        imagePrompt:
          "360 equirectangular panorama of a gallery room hung with Chinese ink landscape paintings and calligraphy scrolls, pale walls, wooden bench, soft directional lighting, empty",
        hotspots: [
          { artworkSlug: "lotus-morning-dew", yaw: -0.9, pitch: 0 },
          { artworkSlug: "night-red-cliff", yaw: 0.6, pitch: 0 },
          { artworkSlug: "orchid-pavilion", yaw: 2.2, pitch: 0 },
        ],
      },
      {
        id: "oil-room",
        name: { zh: "南洋厅", en: "Nanyang Room" },
        imagePrompt:
          "360 equirectangular panorama of a gallery room with Nanyang school oil paintings on warm white walls, wooden floor, bench, soft gallery spotlights, empty room",
        hotspots: [
          { artworkSlug: "morning-mist-batam", yaw: 0.2, pitch: 0 },
          { artworkSlug: "nanyang-flower-market", yaw: -1.5, pitch: 0 },
        ],
      },
    ],
  },
];

export function getTour(slug: string) {
  return tours.find((tour) => tour.slug === slug);
}
