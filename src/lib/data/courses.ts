import type { Course } from "../types";

export const courses: Course[] = [
  {
    slug: "children-calligraphy-foundation",
    name: { zh: "少儿书法启蒙", en: "Calligraphy for Young Beginners" },
    subject: "calligraphy",
    audience: "kids",
    format: "group",
    summary: {
      zh: "面向 6–12 岁零基础学员，从执笔、坐姿与基本笔画入手，一学期完成一件完整作品。",
      en: "A first course for ages 6–12, starting from how to hold the brush and sit, ending with a finished piece each term.",
    },
    goals: [
      { zh: "掌握正确的执笔与坐姿，养成良好书写习惯", en: "Hold the brush and sit correctly, building good habits from the start" },
      { zh: "认识文房四宝，学会基本的用笔与用墨", en: "Know the four treasures of the studio and the basics of brush and ink" },
      { zh: "完成楷书基础笔画与简单幅式作品", en: "Complete foundational regular-script strokes and a simple finished work" },
    ],
    outline: [
      { title: { zh: "第一至三课 · 工具与姿势", en: "Weeks 1–3 · Tools and posture" }, desc: { zh: "认识笔墨纸砚，练习执笔、悬腕与坐姿。", en: "Brush, ink, paper and inkstone; holding the brush, raising the wrist, sitting well." } },
      { title: { zh: "第四至七课 · 基本笔画", en: "Weeks 4–7 · Foundational strokes" }, desc: { zh: "横竖撇捺与转折，配合简单单字练习。", en: "Horizontals, verticals, sweeping strokes and turns, with simple characters." } },
      { title: { zh: "第八至十一课 · 结构初步", en: "Weeks 8–11 · Structure" }, desc: { zh: "间架与重心，临写《多宝塔碑》选字。", en: "Proportion and balance, copying selected characters from the Duobao Pagoda Stele." } },
      { title: { zh: "第十二课 · 完成作品", en: "Week 12 · Final work" }, desc: { zh: "书写四字吉语，学习落款与钤印。", en: "Write a four-character blessing, learn to sign and seal." } },
    ],
    teacherSlug: "zhou-muzhi",
    tuition: "S$480 / 12 课时",
    materials: {
      zh: "含课堂用纸墨与字帖；毛笔、砚台可自带或现场购买。",
      en: "Paper, ink and copybooks included. Brushes and inkstones may be brought or purchased on site.",
    },
    faq: [
      { q: { zh: "零基础可以参加吗？", en: "Can complete beginners join?" }, a: { zh: "可以，本课程即为零基础设计。", en: "Yes — the course is designed for beginners." } },
      { q: { zh: "缺课可以补吗？", en: "Can missed classes be made up?" }, a: { zh: "可安排同期班补课，需提前三天告知。", en: "Make-up classes are available with three days' notice." } },
    ],
    imagePrompt:
      "Children learning Chinese calligraphy at a wooden table in a bright studio, small hands holding brushes, inkstones and paper, warm natural light, documentary photograph",
    sessions: [
      {
        id: "ccf-2027a",
        name: { zh: "2027 春季周六班", en: "Spring 2027 · Saturday" },
        start: "2027-01-09",
        end: "2027-03-27",
        time: { zh: "每周六 10:00 – 11:30", en: "Saturdays, 10:00 – 11:30" },
        venue: { zh: "书画院 · 二号教室", en: "Academy · Studio 2" },
        capacity: 12,
        enrolled: 7,
        fee: "S$480",
        deadline: "2027-01-02",
        status: "open",
      },
      {
        id: "ccf-2027b",
        name: { zh: "2027 春季周日班", en: "Spring 2027 · Sunday" },
        start: "2027-01-10",
        end: "2027-03-28",
        time: { zh: "每周日 14:00 – 15:30", en: "Sundays, 14:00 – 15:30" },
        venue: { zh: "书画院 · 二号教室", en: "Academy · Studio 2" },
        capacity: 12,
        enrolled: 12,
        fee: "S$480",
        deadline: "2027-01-02",
        status: "full",
      },
    ],
  },
  {
    slug: "adult-regular-script",
    name: { zh: "成人楷书精进", en: "Regular Script for Adults" },
    subject: "calligraphy",
    audience: "adult",
    format: "group",
    summary: {
      zh: "面向有一定基础的成人学员，以颜真卿《颜勤礼碑》为范本，系统解决结构松散与用笔乏力的问题。",
      en: "For adults with some experience, working from Yan Zhenqing's Stele of Yan Qinli to resolve loose structure and weak brushwork.",
    },
    goals: [
      { zh: "理解楷书的结字规律与重心控制", en: "Understand the structural logic and balance of regular script" },
      { zh: "建立稳定的中锋用笔与提按节奏", en: "Develop steady centred-tip brushwork and pressure control" },
      { zh: "完成一幅可装裱的整幅作品", en: "Complete a full work suitable for mounting" },
    ],
    outline: [
      { title: { zh: "第一阶段 · 读帖与临摹", en: "Part one · Reading and copying" }, desc: { zh: "分析碑帖的笔画与结构，逐字精临。", en: "Analyse strokes and structure, copying character by character." } },
      { title: { zh: "第二阶段 · 章法训练", en: "Part two · Composition" }, desc: { zh: "由单字到行气，练习条幅与斗方。", en: "From single characters to column rhythm, working on hanging scrolls and square formats." } },
      { title: { zh: "第三阶段 · 创作", en: "Part three · Creation" }, desc: { zh: "自选诗文，完成落款、钤印与装裱。", en: "Choose a poem, finish with signature, seals and mounting." } },
    ],
    teacherSlug: "zhou-muzhi",
    tuition: "S$720 / 12 课时",
    materials: {
      zh: "提供字帖与练习纸，创作纸墨另计。",
      en: "Copybooks and practice paper provided; materials for the final work are extra.",
    },
    faq: [
      { q: { zh: "需要自备毛笔吗？", en: "Do I need my own brush?" }, a: { zh: "建议自备一支兼毫中楷，课堂也可借用。", en: "A medium mixed-hair brush is recommended; loaners are available." } },
      { q: { zh: "课程有作业吗？", en: "Is there homework?" }, a: { zh: "每周临写一页，下次课集中点评。", en: "One page of copying each week, reviewed at the next class." } },
    ],
    imagePrompt:
      "Adult students practicing Chinese regular script calligraphy in an elegant studio, wooden desks, ink and brushes, focused atmosphere, soft window light",
    sessions: [
      {
        id: "ars-2027a",
        name: { zh: "2027 春季周三夜班", en: "Spring 2027 · Wednesday evening" },
        start: "2027-01-13",
        end: "2027-03-31",
        time: { zh: "每周三 19:30 – 21:00", en: "Wednesdays, 19:30 – 21:00" },
        venue: { zh: "书画院 · 一号教室", en: "Academy · Studio 1" },
        capacity: 10,
        enrolled: 8,
        fee: "S$720",
        deadline: "2027-01-06",
        status: "open",
      },
    ],
  },
  {
    slug: "landscape-painting-intro",
    name: { zh: "国画山水入门", en: "Introduction to Landscape Painting" },
    subject: "painting",
    audience: "adult",
    format: "group",
    summary: {
      zh: "从树石法到完整小品，跟随院长陈墨林理解水墨山水的笔墨逻辑与空间经营。",
      en: "From trees and rocks to a complete small work, learn the logic of ink landscape with Director Chen Molin.",
    },
    goals: [
      { zh: "掌握树、石、云、水的基本画法", en: "Learn the basic methods for trees, rocks, clouds and water" },
      { zh: "理解留白与三远法的空间处理", en: "Understand white space and the three distances" },
      { zh: "独立完成一幅山水小品", en: "Complete an independent landscape study" },
    ],
    outline: [
      { title: { zh: "第一至四课 · 树法", en: "Weeks 1–4 · Trees" }, desc: { zh: "枯树、点叶、夹叶，练习枝干穿插。", en: "Bare trees, dotted leaves, outlined leaves; branching structures." } },
      { title: { zh: "第五至八课 · 石法与皴法", en: "Weeks 5–8 · Rocks and texture" }, desc: { zh: "披麻、斧劈、折带三种皴法比较。", en: "Comparing hemp-fibre, axe-cut and folded-belt texture strokes." } },
      { title: { zh: "第九至十二课 · 章法与小品", en: "Weeks 9–12 · Composition" }, desc: { zh: "完成一幅扇面或册页。", en: "Complete a fan or album-leaf painting." } },
    ],
    teacherSlug: "chen-molin",
    tuition: "S$880 / 12 课时",
    materials: {
      zh: "含宣纸与墨；颜料与毛笔自备。",
      en: "Paper and ink included; pigments and brushes are self-supplied.",
    },
    faq: [
      { q: { zh: "没有国画基础可以学吗？", en: "Is prior painting experience required?" }, a: { zh: "可以，本课程从最基础的树石法开始。", en: "No — the course starts from the fundamentals." } },
      { q: { zh: "院长会亲自授课吗？", en: "Does the Director teach personally?" }, a: { zh: "陈院长主讲第一与最后一课，其余由助教辅导。", en: "The Director teaches the first and final sessions; an assistant guides the rest." } },
    ],
    imagePrompt:
      "Elderly Chinese landscape painter demonstrating ink mountains with a brush in a serene studio, students observing, inkstone and scrolls, warm gallery light",
    sessions: [
      {
        id: "lpi-2027a",
        name: { zh: "2027 春季周六进阶班", en: "Spring 2027 · Saturday" },
        start: "2027-02-06",
        end: "2027-05-01",
        time: { zh: "每周六 14:00 – 16:00", en: "Saturdays, 14:00 – 16:00" },
        venue: { zh: "书画院 · 三号教室", en: "Academy · Studio 3" },
        capacity: 10,
        enrolled: 4,
        fee: "S$880",
        deadline: "2027-01-30",
        status: "open",
      },
    ],
  },
  {
    slug: "gongbi-intensive",
    name: { zh: "工笔花鸟研修", en: "Gongbi Bird-and-Flower Intensive" },
    subject: "painting",
    audience: "adult",
    format: "intensive",
    summary: {
      zh: "六天集训，从勾线、分染到罩染，完成一幅工笔团扇，由苏曼卿全程指导。",
      en: "A six-day intensive with Su Manqing, from line drawing to layering colour, ending with a finished gongbi fan painting.",
    },
    goals: [
      { zh: "掌握工笔勾线与三矾九染流程", en: "Master gongbi line work and the layering process" },
      { zh: "理解矿物色与植物色的叠色关系", en: "Understand mineral and vegetable pigments in layers" },
      { zh: "完成一幅团扇作品", en: "Finish a fan painting" },
    ],
    outline: [
      { title: { zh: "第一至二天 · 白描", en: "Days 1–2 · Line drawing" }, desc: { zh: "过稿、勾线，练习线条的粗细与呼吸。", en: "Transferring and outlining, practising line weight and breath." } },
      { title: { zh: "第三至四天 · 分染与罩染", en: "Days 3–4 · Layering" }, desc: { zh: "分染明暗，罩染统一色调。", en: "Shading and unifying tone with washes." } },
      { title: { zh: "第五至六天 · 点蕊与落款", en: "Days 5–6 · Details" }, desc: { zh: "点花蕊、题款、钤印，完成装裱。", en: "Flower centres, inscription, seals and mounting." } },
    ],
    teacherSlug: "su-manqing",
    tuition: "S$1,280 / 6 天",
    materials: {
      zh: "含绢扇、颜料与装裱；勾线笔自备。",
      en: "Silk fan, pigments and mounting included; bring your own lining brush.",
    },
    faq: [
      { q: { zh: "需要绘画基础吗？", en: "Do I need prior experience?" }, a: { zh: "建议有基础白描经验，报名时请附作品照片。", en: "Some line-drawing experience is recommended; please attach a work sample." } },
    ],
    imagePrompt:
      "Close-up of gongbi Chinese painting in progress, fine brush outlining a bird and peony on silk fan, mineral pigments in small dishes, artist's hand, meticulous detail",
    sessions: [
      {
        id: "gbi-2027a",
        name: { zh: "2027 三月集训", en: "March 2027 intensive" },
        start: "2027-03-08",
        end: "2027-03-13",
        time: { zh: "每日 10:00 – 17:00", en: "Daily, 10:00 – 17:00" },
        venue: { zh: "书画院 · 三号教室", en: "Academy · Studio 3" },
        capacity: 8,
        enrolled: 5,
        fee: "S$1,280",
        deadline: "2027-02-20",
        status: "open",
      },
    ],
  },
  {
    slug: "seal-carving-basics",
    name: { zh: "篆刻基础班", en: "Seal Carving Basics" },
    subject: "seal",
    audience: "adult",
    format: "group",
    summary: {
      zh: "从磨石、写篆到刻制与钤印，八堂课完成三方姓名印与一方闲章。",
      en: "From grinding the stone and drafting seal script to carving and printing: eight sessions produce three name seals and one leisure seal.",
    },
    goals: [
      { zh: "了解汉印与皖派、浙派的差异", en: "Understand Han seals and the Anhui and Zhejiang schools" },
      { zh: "掌握冲刀与切刀的基本刀法", en: "Learn the basic push and cut knife techniques" },
      { zh: "独立完成四方印章", en: "Complete four seals independently" },
    ],
    outline: [
      { title: { zh: "第一至二课 · 篆法与印稿", en: "Weeks 1–2 · Seal script and drafts" }, desc: { zh: "工具介绍、磨石、反写上石。", en: "Tools, stone preparation, reversed drafting." } },
      { title: { zh: "第三至五课 · 刀法", en: "Weeks 3–5 · Knife work" }, desc: { zh: "冲刀、切刀练习，刻姓名印。", en: "Practising knife techniques, carving name seals." } },
      { title: { zh: "第六至八课 · 边款与创作", en: "Weeks 6–8 · Inscriptions" }, desc: { zh: "刻边款，完成闲章并钤拓。", en: "Side inscriptions, a leisure seal, and taking rubbings." } },
    ],
    teacherSlug: "zhou-muzhi",
    tuition: "S$680 / 8 课时",
    materials: {
      zh: "含练习石、刻刀与印泥；可自带石材。",
      en: "Practice stones, knives and seal paste included; you may bring your own stone.",
    },
    faq: [
      { q: { zh: "需要书法基础吗？", en: "Is calligraphy experience needed?" }, a: { zh: "有篆书基础更佳，没有也可从写篆学起。", en: "Helpful but not required; we begin with seal-script writing." } },
    ],
    imagePrompt:
      "Chinese seal carving tools and stone seals on a wooden workbench, hands carving characters, red seal paste, close-up detail, warm studio lighting",
    sessions: [
      {
        id: "scb-2027a",
        name: { zh: "2027 春季周四夜班", en: "Spring 2027 · Thursday evening" },
        start: "2027-01-14",
        end: "2027-03-04",
        time: { zh: "每周四 19:30 – 21:00", en: "Thursdays, 19:30 – 21:00" },
        venue: { zh: "书画院 · 篆刻室", en: "Academy · Seal Studio" },
        capacity: 8,
        enrolled: 3,
        fee: "S$680",
        deadline: "2027-01-07",
        status: "open",
      },
    ],
  },
];

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}
