import type { Exhibition } from "../types";

export const exhibitions: Exhibition[] = [
  {
    slug: "annual-collection-2026",
    title: { zh: "年度典藏展：六十年，从清代到今天", en: "Annual Collection: Sixty Years, Qing to Now" },
    type: "current",
    start: "2026-09-12",
    end: "2026-12-20",
    venue: { zh: "书画院 · 主展厅", en: "Academy · Main Gallery" },
    intro: {
      zh: "从 1896 年的楷书残卷到 2021 年的当代拼贴，四十二件藏品串起书画院六十年的收藏脉络。八件作品首次公开展出。",
      en: "From an 1896 regular-script fragment to a 2021 collage, forty-two works trace sixty years of collecting at the Academy, with eight shown for the first time.",
    },
    posterPrompt:
      "Elegant museum poster for a Chinese art collection exhibition, dark ink wash background, a hanging scroll detail, minimal gold typography, sophisticated Asian gallery aesthetic",
    artworkSlugs: [
      "thousand-character-fragment",
      "su-shi-lyrics-scroll",
      "mist-over-nanyang",
      "morning-mist-batam",
      "rain-tree-iii",
    ],
  },
  {
    slug: "nanyang-dialogue",
    title: { zh: "南洋对谈：新中水墨交流展", en: "Nanyang Dialogue: Singapore–China Ink Exchange" },
    type: "upcoming",
    start: "2027-03-06",
    end: "2027-05-16",
    venue: { zh: "书画院 · 东展厅", en: "Academy · East Gallery" },
    intro: {
      zh: "二十四位来自杭州、广州与新加坡的艺术家，以「水与城」为题，呈现四十八件新作。展期含三场艺术家对谈与两场工作坊。",
      en: "Twenty-four artists from Hangzhou, Guangzhou and Singapore respond to 'Water and City' with forty-eight new works, accompanied by three artist talks and two workshops.",
    },
    posterPrompt:
      "Contemporary ink art exhibition poster, abstract black ink splash over a pale city map, red seal accent, minimalist typography, white space",
    artworkSlugs: ["spring-lion-city", "lotus-morning-dew", "night-red-cliff"],
  },
  {
    slug: "ink-lotus-solo",
    title: { zh: "苏曼卿：墨荷个展", en: "Su Manqing: Lotus in Ink" },
    type: "past",
    start: "2026-04-11",
    end: "2026-06-08",
    venue: { zh: "书画院 · 西展厅", en: "Academy · West Gallery" },
    intro: {
      zh: "展出苏曼卿近十年创作的二十六件荷花题材作品，包括首次公开的六米长卷《荷塘月色》。",
      en: "Twenty-six lotus works from the past decade, including the first showing of the six-metre handscroll Moonlight over the Lotus Pond.",
    },
    posterPrompt:
      "Solo exhibition poster of Chinese ink lotus paintings, single large lotus leaf in sumi ink on off-white paper, elegant serif typography, serene minimal design",
    artworkSlugs: ["lotus-morning-dew"],
  },
  {
    slug: "nanyang-oil-heritage",
    title: { zh: "南洋油画遗产：黄南山回顾展", en: "Nanyang Oil: A Huang Nanshan Retrospective" },
    type: "past",
    start: "2025-10-03",
    end: "2025-12-14",
    venue: { zh: "新加坡华族文化中心", en: "Singapore Chinese Cultural Centre" },
    intro: {
      zh: "与新加坡华族文化中心合作，回顾黄南山四十年的创作，展出油画、素描与写生稿共七十八件。",
      en: "A collaboration with the Singapore Chinese Cultural Centre surveying four decades of Huang Nanshan's practice across seventy-eight oils, drawings and sketches.",
    },
    posterPrompt:
      "Retrospective exhibition poster of Nanyang school oil paintings, tropical village scene in warm ochre and green, vintage typography, gallery poster design",
    artworkSlugs: ["morning-mist-batam", "nanyang-flower-market"],
  },
];

export function getExhibition(slug: string) {
  return exhibitions.find((exhibition) => exhibition.slug === slug);
}

export function exhibitionsByType(type: Exhibition["type"]) {
  return exhibitions.filter((exhibition) => exhibition.type === type);
}
