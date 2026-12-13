import type { Artist } from "../types";

export const artists: Artist[] = [
  {
    slug: "chen-molin",
    name: { zh: "陈墨林", en: "Chen Molin" },
    title: { zh: "院长 · 驻院艺术家", en: "Director · Resident Artist" },
    based: { zh: "新加坡", en: "Singapore" },
    born: "1940",
    portraitPrompt:
      "Black and white portrait photograph of an elderly Chinese male painter in a linen jacket, calm expression, seated in a studio with hanging ink paintings softly blurred behind, natural window light",
    bio: {
      zh: "陈墨林，1940 年生于福建泉州，1958 年南渡新加坡。早年师从海上名家研习山水，后长期任教于书画院，1998 年起担任院长。其画以水墨为骨、以南洋风物为肉，笔下烟雨常带故土与南洋两重气息。",
      en: "Born in Quanzhou, Fujian in 1940, Chen Molin moved to Singapore in 1958. Trained in landscape painting under Shanghai masters, he has taught at the Academy for decades and has served as Director since 1998. His work unites the structure of literati ink with the light and vegetation of Southeast Asia.",
    },
    resume: [
      { zh: "1958 年移居新加坡，任教于南洋美术专科学校", en: "1958 — Moved to Singapore; taught at Nanyang Academy of Fine Arts" },
      { zh: "1976 年首次个人画展，新加坡国家图书馆", en: "1976 — First solo exhibition, National Library, Singapore" },
      { zh: "1998 年出任新加坡书画院院长", en: "1998 — Appointed Director of the Academy" },
      { zh: "2014 年获新加坡文化奖提名", en: "2014 — Nominated for the Singapore Cultural Medallion" },
    ],
    style: {
      zh: "以书入画，重骨法用笔；构图取宋人全景之意，而墨色湿润、层次通透，形成介于传统与写生之间的南洋水墨语言。",
      en: "Calligraphic brushwork underpins his painting. He borrows the full-view composition of Song landscape while allowing ink to stay wet and translucent, creating an ink language between tradition and observation.",
    },
    honors: [
      { zh: "作品藏于新加坡国家美术馆、新加坡华族文化中心", en: "Collection of the National Gallery Singapore and Singapore Chinese Cultural Centre" },
      { zh: "2019 年《南洋烟雨》入选年度典藏展", en: "2019 — Mist over Nanyang shown in the Annual Collection Exhibition" },
    ],
  },
  {
    slug: "lin-yanqiu",
    name: { zh: "林砚秋", en: "Lin Yanqiu" },
    title: { zh: "创院顾问 · 书法家", en: "Founding Advisor · Calligrapher" },
    based: { zh: "新加坡", en: "Singapore" },
    born: "1915",
    portraitPrompt:
      "Sepia-toned archival photograph of a middle-aged Chinese calligrapher in a long gown holding a brush, inkstone and paper on a wooden desk, 1940s studio setting, soft grain",
    bio: {
      zh: "林砚秋（1915–1998），原名林秋声，广东新会人。民国时期以行草名于岭南，南来后长期以鬻书与教学为生，是书画院创院顾问之一。其书宗二王，兼取米芾之跳宕，晚岁归于平淡。",
      en: "Lin Yanqiu (1915–1998), born in Xinhui, Guangdong, was known in Lingnan for running and cursive script. After settling in Singapore he lived by his brush and by teaching, and became a founding advisor of the Academy. His work follows the Two Wangs with the verve of Mi Fu, settling into quiet restraint in later years.",
    },
    resume: [
      { zh: "1936 年毕业于广州美术专科学校", en: "1936 — Graduated from Guangzhou Academy of Fine Arts" },
      { zh: "1952 年南来新加坡，设砚授徒", en: "1952 — Settled in Singapore and opened a studio" },
      { zh: "1998 年参与筹建新加坡书画院", en: "1998 — Co-founded the Academy" },
    ],
    style: {
      zh: "行笔以中锋为主，转折处见提按；结字欹侧而不失重心，章法疏朗，尤擅手卷与尺牍。",
      en: "Centred-tip brushwork with visible pressure at each turn; characters lean yet never lose their centre of gravity. He excelled at handscrolls and letters.",
    },
    honors: [
      { zh: "手卷《行书苏轼词卷》为馆藏镇馆之宝", en: "His handscroll of Su Shi's lyrics is a masterwork of the collection" },
    ],
  },
  {
    slug: "su-manqing",
    name: { zh: "苏曼卿", en: "Su Manqing" },
    title: { zh: "驻院艺术家 · 花鸟", en: "Resident Artist · Bird-and-Flower" },
    based: { zh: "新加坡", en: "Singapore" },
    born: "1972",
    portraitPrompt:
      "Portrait of a Chinese woman artist in her fifties wearing a dark linen shirt, standing beside a large ink lotus painting, soft daylight, minimalist gallery interior",
    bio: {
      zh: "苏曼卿，1972 年生于新加坡，毕业于中国美术学院国画系。她以工笔与写意兼擅的花鸟见长，近年转向大幅水墨荷花与山水，画面安静而有呼吸感。",
      en: "Born in Singapore in 1972 and trained at the China Academy of Art, Su Manqing is known for bird-and-flower painting in both fine and free styles. Recent large-scale lotus and landscape works are quiet, spacious and deeply respiratory.",
    },
    resume: [
      { zh: "1996 年毕业于中国美术学院国画系", en: "1996 — Graduated from the China Academy of Art" },
      { zh: "2011 年于新加坡举办《墨荷》个展", en: "2011 — Solo exhibition Lotus in Ink, Singapore" },
      { zh: "2018 年起任教于书画院", en: "2018 — Joined the Academy as instructor" },
    ],
    style: {
      zh: "用墨清透，善于以水破墨；工笔处收敛精细，写意处放笔直取，追求「静中有动」的南国气息。",
      en: "Transparent ink, often broken by water. Fine brush passages are restrained while free passages are direct — a southern stillness with movement inside.",
    },
    honors: [
      { zh: "2020 年新加坡华族文化贡献奖（视觉艺术）", en: "2020 — Singapore Chinese Cultural Contribution Award (Visual Arts)" },
      { zh: "作品藏于新加坡华族文化中心", en: "Collection of the Singapore Chinese Cultural Centre" },
    ],
  },
  {
    slug: "huang-nanshan",
    name: { zh: "黄南山", en: "Huang Nanshan" },
    title: { zh: "已故名家 · 南洋油画", en: "Late Master · Nanyang Oil" },
    based: { zh: "新加坡", en: "Singapore" },
    born: "1925",
    portraitPrompt:
      "Archival black and white photograph of a Chinese painter in a white shirt standing before an easel outdoors in tropical Singapore, 1960s, palm trees, film grain",
    bio: {
      zh: "黄南山（1925–2001），生于马来亚槟城，后定居新加坡。南洋美术运动重要成员，以厚重油彩描绘甘榜、花市与海岸，色彩浓烈而结构坚实。",
      en: "Huang Nanshan (1925–2001) was born in Penang and later settled in Singapore. A key figure of the Nanyang art movement, he painted kampongs, flower markets and coastlines in thick oil, with strong colour and firm structure.",
    },
    resume: [
      { zh: "1949 年毕业于南洋美术专科学校", en: "1949 — Graduated from Nanyang Academy of Fine Arts" },
      { zh: "1962 年参加南洋美术运动联展", en: "1962 — Exhibited in the Nanyang art movement group show" },
      { zh: "1990 年退休后专注创作", en: "1990 — Retired from teaching to paint full time" },
    ],
    style: {
      zh: "以西方油彩转译热带光色，笔触粗粝，善用赭石、翠绿与群青的对比，画面带有强烈的现场感。",
      en: "Tropical light translated into oil: coarse brushwork and contrasts of ochre, emerald and ultramarine create a strong sense of place.",
    },
    honors: [
      { zh: "作品藏于新加坡国家美术馆", en: "Collection of National Gallery Singapore" },
    ],
  },
  {
    slug: "shen-shiquan",
    name: { zh: "沈石泉", en: "Shen Shiquan" },
    title: { zh: "清代名家 · 楷书", en: "Qing Master · Regular Script" },
    based: { zh: "中国 · 福建", en: "Fujian, China" },
    born: "1868",
    portraitPrompt:
      "Late Qing dynasty albumen photograph of an elderly Chinese scholar in a mandarin jacket and cap, seated with a brush and scroll, studio backdrop, sepia tone, aged paper texture",
    bio: {
      zh: "沈石泉（1868–1949），福建侯官人，清末举人。工楷书，宗颜真卿而参以欧体之严整，晚年主讲书院，墨迹多为闽中藏家所重。",
      en: "Shen Shiquan (1868–1949) was a late Qing scholar from Fuzhou. His regular script follows Yan Zhenqing with the rigour of Ouyang Xun; in later life he taught at academies and his calligraphy was prized by Fujian collectors.",
    },
    resume: [
      { zh: "1894 年中举", en: "1894 — Passed the provincial examination" },
      { zh: "1908 年主讲福州致用书院", en: "1908 — Lectured at the Zhiyong Academy, Fuzhou" },
      { zh: "1949 年逝世，作品由家族保存", en: "1949 — Died; works preserved by the family" },
    ],
    style: {
      zh: "结体宽博，横细竖重，起收含蓄；大字尤见庙堂之气，小楷则温润如珠。",
      en: "Broad structures, thin horizontals and weighty verticals, with restrained entries and exits. Large characters carry a ceremonial presence; small script is warm and precise.",
    },
    honors: [
      { zh: "《千字文残卷》为书画院最早入藏作品之一", en: "His Thousand Character Classic fragment is among the Academy's earliest acquisitions" },
    ],
  },
  {
    slug: "zhou-muzhi",
    name: { zh: "周慕之", en: "Zhou Muzhi" },
    title: { zh: "驻院书法家 · 篆刻", en: "Resident Calligrapher · Seal Carving" },
    based: { zh: "新加坡", en: "Singapore" },
    born: "1965",
    portraitPrompt:
      "Portrait of a Chinese male calligrapher in his sixties wearing round glasses and a grey mandarin-collar shirt, holding a seal stone, shelves of ink rubbings behind, warm light",
    bio: {
      zh: "周慕之，1965 年生于新加坡，祖籍广东潮安。幼承家学，治印三十余年，兼工篆隶。现为书画院驻院书法家，主持篆刻与楷书课程。",
      en: "Born in Singapore in 1965 to a Teochew family, Zhou Muzhi learned seal carving at home and has practised for over thirty years. He works in seal and clerical script and leads the Academy's seal-carving and regular-script programmes.",
    },
    resume: [
      { zh: "1988 年加入新加坡书法家协会", en: "1988 — Joined the Singapore Calligraphy Association" },
      { zh: "2005 年《周慕之印存》出版", en: "2005 — Published Collected Seals of Zhou Muzhi" },
      { zh: "2016 年起任教于书画院", en: "2016 — Joined the Academy" },
    ],
    style: {
      zh: "印从书出，白文取汉铸印之浑厚，朱文参皖派之流动；边款以单刀行书，爽利自然。",
      en: "Seals follow his calligraphy: intaglio after Han cast seals, relief with the flow of the Anhui school; side inscriptions cut in single-blade running script.",
    },
    honors: [
      { zh: "2017 年新加坡篆刻展金奖", en: "2017 — Gold award, Singapore Seal Carving Exhibition" },
    ],
  },
  {
    slug: "he-qiyuan",
    name: { zh: "何启元", en: "He Qiyuan" },
    title: { zh: "驻院艺术家 · 当代水墨", en: "Resident Artist · Contemporary Ink" },
    based: { zh: "新加坡", en: "Singapore" },
    born: "1978",
    portraitPrompt:
      "Portrait of a younger Chinese male artist in a black T-shirt in a bright minimalist studio, large abstract ink painting on the wall, natural light, contemporary art magazine style",
    bio: {
      zh: "何启元，1978 年生于新加坡，毕业于伦敦大学金史密斯学院。他以城市景观与热带植物为题，用水墨与综合媒材探讨「南洋」在当代的视觉经验。",
      en: "Born in Singapore in 1978 and trained at Goldsmiths, He Qiyuan works with ink and mixed media on urban landscape and tropical vegetation, asking what 'Nanyang' looks like today.",
    },
    resume: [
      { zh: "2003 年毕业于金史密斯学院", en: "2003 — Graduated from Goldsmiths, University of London" },
      { zh: "2015 年参加新加坡双年展", en: "2015 — Exhibited at the Singapore Biennale" },
      { zh: "2021 年加入书画院", en: "2021 — Joined the Academy" },
    ],
    style: {
      zh: "以泼墨与拼贴并置，画面在具象与抽象之间游移；常以雨树、组屋与海岸线为母题。",
      en: "Splashed ink meets collage; images hover between figuration and abstraction, with rain trees, HDB blocks and shorelines as recurring motifs.",
    },
    honors: [
      { zh: "2022 年新加坡青年艺术家奖提名", en: "2022 — Nominated for the Singapore Young Artist Award" },
    ],
  },
];

export function getArtist(slug: string) {
  return artists.find((artist) => artist.slug === slug);
}
