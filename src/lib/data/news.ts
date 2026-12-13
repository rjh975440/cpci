import type { NewsPost } from "../types";

export const news: NewsPost[] = [
  {
    slug: "spring-gathering-2026",
    title: { zh: "丙午新春雅集：三十位书家同写春联", en: "Spring Gathering 2026: Thirty Calligraphers, One Wall of Couplets" },
    category: "gathering",
    date: "2026-02-18",
    author: { zh: "院务处", en: "Academy Office" },
    excerpt: {
      zh: "年初二，书画院中庭挂满手写春联。三十位书家与百余名公众一同守岁、写福、品茶。",
      en: "On the second day of the Lunar New Year, the courtyard filled with handwritten couplets as thirty calligraphers and over a hundred visitors welcomed the spring.",
    },
    body: [
      {
        zh: "清晨七点，中庭的长桌已经铺好红纸。周慕之老师第一个到场，他把毛笔在清水里浸开，说今年的第一副春联要写给院里的老门房。",
        en: "At seven in the morning the long tables in the courtyard were already laid with red paper. Zhou Muzhi was first to arrive; he wet his brush in clean water and said the first couplet of the year would be for the Academy's old caretaker.",
      },
      {
        zh: "上午十点，人流渐密。书法家们分列两侧，公众可自选吉语，由书家现场书写。最受欢迎的是「平安」二字，一上午写了两百余张。",
        en: "By ten the crowd had thickened. Calligraphers worked along both sides while visitors chose their own auspicious phrases. 'Peace' was the most requested word — written more than two hundred times before noon.",
      },
      {
        zh: "午后，院内准备了茶与年糕。陈墨林院长说，雅集不是为了表演书法，而是让人重新记起，写字原本是生活的一部分。",
        en: "Tea and rice cakes were served in the afternoon. Director Chen Molin remarked that the gathering was not a calligraphy performance but a reminder that writing was once simply part of daily life.",
      },
    ],
    coverPrompt:
      "Chinese New Year calligraphy gathering in a Singapore courtyard, red paper couplets hanging to dry, calligraphers writing with brushes, visitors watching, warm afternoon light, documentary photography",
  },
  {
    slug: "singapore-china-ink-exchange",
    title: { zh: "中新水墨交流展在新加坡揭幕", en: "Singapore–China Ink Exchange Opens" },
    category: "exchange",
    date: "2026-06-21",
    author: { zh: "学术部", en: "Curatorial Department" },
    excerpt: {
      zh: "来自杭州、广州与新加坡的二十四位艺术家，以「水与城」为题，呈现四十八件水墨新作。",
      en: "Twenty-four artists from Hangzhou, Guangzhou and Singapore present forty-eight new ink works under the theme 'Water and City'.",
    },
    body: [
      {
        zh: "展览由新加坡书画院与中国美术学院联合主办，是双方自 2018 年建立合作关系以来的第三次联展。",
        en: "Co-organised with the China Academy of Art, the exhibition is the third joint presentation since the partnership began in 2018.",
      },
      {
        zh: "策展人苏曼卿将展览分为「江」「雨」「城」三个章节：江是迁徙的路径，雨是热带的气候，城则是当下的生活现场。",
        en: "Curator Su Manqing divided the show into three chapters: River, Rain and City — migration, tropical climate, and the lived present.",
      },
      {
        zh: "展览将持续至 8 月 30 日，期间每周六下午设有艺术家导览。",
        en: "The exhibition runs until 30 August, with artist-led tours each Saturday afternoon.",
      },
    ],
    coverPrompt:
      "Contemporary Chinese ink art exhibition in a minimalist Singapore gallery, large monochrome paintings on white walls, visitors silhouetted, polished concrete floor, soft gallery lighting",
  },
  {
    slug: "annual-collection-2026",
    title: { zh: "年度典藏展开幕：从清代到当代的六十年", en: "Annual Collection Exhibition: Sixty Years, Qing to Now" },
    category: "exhibition",
    date: "2026-09-12",
    author: { zh: "院务处", en: "Academy Office" },
    excerpt: {
      zh: "本年度典藏展精选四十二件藏品，其中八件为首次公开展出。",
      en: "This year's collection exhibition presents forty-two works, eight of them shown publicly for the first time.",
    },
    body: [
      {
        zh: "展览以时间为轴，从沈石泉 1896 年的楷书残卷起，经林砚秋、黄南山，至何启元 2021 年的拼贴水墨。",
        en: "Arranged chronologically, the show begins with Shen Shiquan's 1896 regular-script fragment and moves through Lin Yanqiu and Huang Nanshan to He Qiyuan's 2021 collage.",
      },
      {
        zh: "首次展出的包括三件民国时期的手札与五件南洋油画写生稿，均来自近年的整理与修复。",
        en: "Debuting are three Republican-era letters and five Nanyang oil sketches, all drawn from recent conservation and cataloguing work.",
      },
      {
        zh: "展期至 12 月 20 日，免费入场，周一闭馆。",
        en: "On view until 20 December, free entry, closed Mondays.",
      },
    ],
    coverPrompt:
      "Museum exhibition of Chinese ink paintings and calligraphy scrolls in a dark elegant gallery, spotlit artworks, a single visitor looking, minimalist Asian museum interior",
  },
  {
    slug: "how-to-read-running-script",
    title: { zh: "如何读懂一幅行书", en: "How to Read a Running-Script Work" },
    category: "knowledge",
    date: "2026-10-05",
    author: { zh: "学术部", en: "Curatorial Department" },
    excerpt: {
      zh: "行书不是「写得快的楷书」。从笔势、字距到墨色，四个入口帮你看懂一件行书作品。",
      en: "Running script is not simply fast regular script. Four entry points — momentum, spacing, ink and rhythm — for looking at a work.",
    },
    body: [
      {
        zh: "一看笔势。行书的每一笔都与下一笔呼应，上一字的收笔常常指向下一字的起笔，这种看不见的连线就是「气」。",
        en: "First, momentum. Every stroke in running script answers the next; the ending of one character often points to the beginning of another. That invisible line is the 'breath' of the work.",
      },
      {
        zh: "二看字距与行距。楷书字字独立，行书则常以两三字为一组，组与组之间的空隙形成节奏。",
        en: "Second, spacing. Regular script isolates each character; running script groups two or three together, and the gaps between groups create rhythm.",
      },
      {
        zh: "三看墨色。浓墨处多为情绪高点，枯笔处则常见于速度加快之时。墨的干湿是时间的痕迹。",
        en: "Third, ink. Dense ink often marks emotional peaks; dry brush records acceleration. Wet and dry are traces of time.",
      },
      {
        zh: "四看落款与印章。它们不只是署名，也参与画面的平衡。",
        en: "Fourth, signature and seals. They are not merely attribution but part of the composition's balance.",
      },
    ],
    coverPrompt:
      "Detail of Chinese running script calligraphy, close macro view of brush strokes on textured paper, red seal in corner, raking light, elegant minimal composition",
  },
  {
    slug: "academy-heritage-award",
    title: { zh: "书画院获颁新加坡文化遗产贡献奖", en: "Academy Receives Singapore Heritage Contribution Award" },
    category: "award",
    date: "2026-11-02",
    author: { zh: "院务处", en: "Academy Office" },
    excerpt: {
      zh: "因长期保存与推广华人书画艺术，书画院获颁本年度文化遗产贡献奖。",
      en: "Recognised for long-term preservation and promotion of Chinese painting and calligraphy in Singapore.",
    },
    body: [
      {
        zh: "评审认为，书画院在过去二十八年中建立了系统的馆藏档案，并通过免费课程与社区导览，让书画艺术进入更广泛的公众视野。",
        en: "The jury cited the Academy's systematic collection archive built over twenty-eight years, and its free classes and community tours that brought the art to a wider public.",
      },
      {
        zh: "院长陈墨林在致辞中表示，荣誉属于所有曾经在这里写字、看画、教课的人。",
        en: "Accepting the award, Director Chen Molin said the honour belonged to everyone who had ever written, looked or taught within these rooms.",
      },
    ],
    coverPrompt:
      "Award ceremony in Singapore, a Chinese cultural organisation receiving a glass trophy on stage, warm stage lighting, audience applauding, elegant formal event photography",
  },
];

export function getNews(slug: string) {
  return news.find((post) => post.slug === slug);
}
