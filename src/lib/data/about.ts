import type { L } from "../types";

export const aboutContent = {
  intro: {
    zh: "新加坡书画院成立于 1998 年，由一群南来书画家与本地文化工作者共同发起。建院之初只有一间课室与百余件藏品，如今已发展为集收藏、研究、教学与交流于一体的华人书画机构。",
    en: "Founded in 1998 by a group of immigrant painters, calligraphers and local cultural workers, the Academy began with a single classroom and just over a hundred works. It has since grown into an institution devoted to collecting, research, teaching and exchange.",
  } satisfies L,
  history: {
    zh: [
      "1998 年，林砚秋、陈墨林等十二位书画家在丹戎巴葛一间店屋楼上创办书画院，首任院长为林砚秋。建院宗旨只有一句：让书画在新加坡有人看、有人学、有人传。",
      "2003 年，书画院迁入现址，设主展厅、两个教室与一间篆刻室，开始系统整理馆藏并建立档案。",
      "2012 年，首批藏品完成数字化，高清图像与藏品信息首次向公众开放。",
      "2018 年，与中国美术学院建立合作关系，启动两年一度的新中水墨交流展。",
      "2026 年，获颁新加坡文化遗产贡献奖。",
    ],
    en: [
      "In 1998, twelve painters and calligraphers including Lin Yanqiu and Chen Molin founded the Academy above a shophouse on Tanjong Pagar Road, with Lin Yanqiu as its first director. Its purpose was stated in one line: that painting and calligraphy in Singapore should be seen, learned and passed on.",
      "In 2003 the Academy moved to its present premises, adding a main gallery, two studios and a seal-carving room, and began systematically cataloguing the collection.",
      "In 2012 the first works were digitised, making high-resolution images and collection records publicly available for the first time.",
      "In 2018 a partnership with the China Academy of Art was established, launching a biennial Singapore–China ink exchange.",
      "In 2026 the Academy received the Singapore Heritage Contribution Award.",
    ],
  } satisfies { zh: string[]; en: string[] },
  milestones: [
    { year: "1998", zh: "书画院创立", en: "Academy founded" },
    { year: "2003", zh: "迁入丹戎巴葛现址", en: "Moved to Tanjong Pagar" },
    { year: "2012", zh: "馆藏数字化启动", en: "Digitisation begins" },
    { year: "2018", zh: "新中交流展启动", en: "Exchange programme launched" },
    { year: "2026", zh: "获文化遗产贡献奖", en: "Heritage award received" },
  ],
  structure: [
    { role: { zh: "院长", en: "Director" }, name: { zh: "陈墨林", en: "Chen Molin" } },
    { role: { zh: "学术委员会", en: "Academic Committee" }, name: { zh: "苏曼卿 · 周慕之 · 何启元", en: "Su Manqing · Zhou Muzhi · He Qiyuan" } },
    { role: { zh: "教务", en: "Registrar" }, name: { zh: "教务组", en: "Office of the Registrar" } },
    { role: { zh: "典藏与修复", en: "Collection & Conservation" }, name: { zh: "典藏组", en: "Collections Team" } },
  ],
  honors: {
    zh: [
      "2026 新加坡文化遗产贡献奖",
      "2020 新加坡华族文化贡献奖（视觉艺术）",
      "2019 年度新加坡艺术机构档案奖",
      "作品藏于新加坡国家美术馆、新加坡华族文化中心",
    ],
    en: [
      "2026 Singapore Heritage Contribution Award",
      "2020 Singapore Chinese Cultural Contribution Award (Visual Arts)",
      "2019 Singapore Arts Organisation Archive Award",
      "Works held in the National Gallery Singapore and Singapore Chinese Cultural Centre",
    ],
  } satisfies { zh: string[]; en: string[] },
  partners: [
    { zh: "中国美术学院", en: "China Academy of Art" },
    { zh: "新加坡华族文化中心", en: "Singapore Chinese Cultural Centre" },
    { zh: "新加坡书法家协会", en: "Singapore Calligraphy Association" },
    { zh: "南洋艺术学院", en: "Nanyang Academy of Fine Arts" },
  ],
  venuePrompts: [
    "Minimal Chinese art gallery interior in Singapore, white walls, dark timber floors, hanging scrolls, natural light from tall windows, empty and serene",
    "Traditional shophouse facade in Tanjong Pagar Singapore, restored pastel plaster, wooden shutters, tropical afternoon light",
    "Calligraphy classroom with wooden desks, inkstones, brushes and paper, large windows, warm daylight, no people",
  ],
};
