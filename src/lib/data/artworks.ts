import type { Artwork } from "../types";

export const artworks: Artwork[] = [
  {
    slug: "mist-over-nanyang",
    title: { zh: "南洋烟雨", en: "Mist over Nanyang" },
    artistSlug: "chen-molin",
    category: "painting",
    era: "modern",
    grade: "treasure",
    year: "1968",
    medium: { zh: "水墨设色纸本", en: "Ink and colour on paper" },
    dimensions: "138 × 68 cm",
    accession: "CCPA-1968-012",
    summary: {
      zh: "以闽南丘陵与南洋雨林交叠的意象入画，远山如黛，近树含烟，是陈墨林南来十年后确立个人面貌的代表作。",
      en: "Hills of southern Fujian and the rainforest of Nanyang overlap in this landmark work, painted ten years after Chen Molin's arrival and marking the maturity of his personal language.",
    },
    appreciation: {
      zh: "全幅以淡墨铺底，层层积染出湿润的空气感；中景留白为江，帆影仅以数笔点出。画家不用斧劈皴，而以长披麻皴与湿笔晕染并行，使山体既有宋人的体量，又带着热带的氤氲。右下角「南洋烟雨」四字以行书题写，钤白文印「墨林」，与画面共同构成完整的文人图式。",
      en: "Pale ink establishes a humid atmosphere through repeated washes; the river is left as white space, a sail suggested with a few strokes. Instead of axe-cut texture strokes, long hemp-fibre strokes and wet washes give the mountains Song-dynasty mass without losing tropical haze. The title in running script and the artist's intaglio seal complete a literati composition.",
    },
    provenance: {
      zh: "1968 年画家自存，1999 年由陈墨林捐赠书画院，为建院首批入藏作品。",
      en: "Retained by the artist in 1968; donated to the Academy by Chen Molin in 1999 as part of its founding collection.",
    },
    tags: [
      { zh: "馆藏精品", en: "Masterwork" },
      { zh: "南洋水墨", en: "Nanyang ink" },
      { zh: "山水", en: "Landscape" },
    ],
    imagePrompt:
      "Traditional Chinese ink landscape painting of misty tropical hills and a wide river, wet ink washes, distant sailboat, hanging scroll composition, aged xuan paper texture, museum quality photograph, soft even lighting",
    featured: true,
    onView: true,
  },
  {
    slug: "su-shi-lyrics-scroll",
    title: { zh: "行书苏轼词卷", en: "Running Script: Su Shi's Lyrics" },
    artistSlug: "lin-yanqiu",
    category: "calligraphy",
    era: "republic",
    grade: "treasure",
    year: "1943",
    medium: { zh: "水墨纸本手卷", en: "Ink on paper, handscroll" },
    dimensions: "32 × 420 cm",
    accession: "CCPA-1943-004",
    summary: {
      zh: "林砚秋壮年所书苏轼《水调歌头》《念奴娇》二阕，行气贯通，为其存世手卷中篇幅最长者。",
      en: "Written in Lin Yanqiu's prime, this handscroll transcribes two Su Shi lyrics in a single continuous breath — the longest of his surviving scrolls.",
    },
    appreciation: {
      zh: "卷首以浓墨起笔，字距紧密；至「但愿人长久」处忽然放开，行距渐宽，墨色由润转枯，情绪随文辞推进。全卷三十六行，无一懈笔，转折处多见提按之力。卷尾有民国三十三年自题，述南来心境，是研究其书风与生平的重要实物。",
      en: "Opening in dense ink with tight spacing, the writing loosens at 'may we all live long', spacing widening as ink dries — emotion following the text. Thirty-six lines hold without a slack stroke, pressure visible at every turn. A colophon dated 1943 records his state of mind after moving south, making the scroll a key document of both style and biography.",
    },
    provenance: {
      zh: "林氏家属旧藏，2010 年由书画院购藏。",
      en: "Formerly in the artist's family; acquired by the Academy in 2010.",
    },
    tags: [
      { zh: "镇馆之宝", en: "Masterwork" },
      { zh: "手卷", en: "Handscroll" },
      { zh: "民国书法", en: "Republican calligraphy" },
    ],
    imagePrompt:
      "Chinese calligraphy handscroll in running script, black ink on aged cream paper, red seal stamps, elegant cursive characters, photographed flat under soft museum light, high resolution detail",
    featured: true,
    onView: true,
  },
  {
    slug: "lotus-morning-dew",
    title: { zh: "墨荷清露", en: "Lotus in Morning Dew" },
    artistSlug: "su-manqing",
    category: "painting",
    era: "contemporary",
    grade: "fine",
    year: "2015",
    medium: { zh: "水墨纸本", en: "Ink on paper" },
    dimensions: "96 × 178 cm",
    accession: "CCPA-2015-031",
    summary: {
      zh: "苏曼卿以水破墨写荷塘晨露，大片留白既是水面也是雾气，为其「静中有动」系列的代表。",
      en: "Su Manqing breaks ink with water to paint a lotus pond at dawn; broad white space reads at once as water and mist — a signature of her stillness-with-movement series.",
    },
    appreciation: {
      zh: "画面只取荷塘一角：三片叶、两朵花、一根断梗。淡墨铺陈叶面，浓墨点出叶心，花瓣以极细的线勾出后略施白粉。水痕自然渗化，形成晨露未干的湿润感。右侧留白近半，令观者的视线在虚实之间往返。",
      en: "Only a corner of the pond is shown: three leaves, two blossoms, one broken stem. Pale washes build the leaves, dark ink marks their centres, petals are outlined in the finest line and touched with white. Water marks bleed naturally into the paper, leaving everything damp with dew, while nearly half the sheet stays empty.",
    },
    provenance: {
      zh: "2016 年由艺术家捐赠。",
      en: "Donated by the artist in 2016.",
    },
    tags: [
      { zh: "水墨荷花", en: "Lotus" },
      { zh: "当代", en: "Contemporary" },
    ],
    imagePrompt:
      "Minimalist Chinese ink painting of lotus leaves and two white blossoms in a misty pond, large negative space, subtle wet ink washes on rice paper, serene museum photograph",
    featured: true,
    onView: true,
  },
  {
    slug: "morning-mist-batam",
    title: { zh: "峇淡岛晨雾", en: "Morning Mist, Batam" },
    artistSlug: "huang-nanshan",
    category: "oil",
    era: "modern",
    grade: "fine",
    year: "1972",
    medium: { zh: "油彩画布", en: "Oil on canvas" },
    dimensions: "91 × 122 cm",
    accession: "CCPA-1972-018",
    summary: {
      zh: "黄南山以厚重笔触描绘峇淡岛渔村清晨，是其南洋油画时期色彩最为克制的作品之一。",
      en: "Huang Nanshan's thickly painted dawn over a Batam fishing village — one of the most restrained palettes of his Nanyang period.",
    },
    appreciation: {
      zh: "画家以灰蓝与赭石建立清晨的低彩度，仅在屋脊与船身点入少量朱红。前景的沙地用刮刀平涂，肌理粗粝；远处海面以横向笔触轻轻带过，雾气因此显得可触。构图上，斜向的岸线与垂直的椰树形成稳定而松弛的张力。",
      en: "Grey-blue and ochre set the low-toned morning, with touches of vermilion only on roof ridges and hulls. The foreground sand is laid in flat with a palette knife, its texture coarse, while the distant sea is swept in horizontal strokes so the mist feels tangible. A diagonal shore meets vertical palms in calm tension.",
    },
    provenance: {
      zh: "原藏于新加坡私人藏家，2012 年入藏。",
      en: "Private collection, Singapore; acquired in 2012.",
    },
    tags: [
      { zh: "南洋油画", en: "Nanyang oil" },
      { zh: "风景", en: "Landscape" },
    ],
    imagePrompt:
      "Nanyang school oil painting of a tropical fishing village at dawn, muted grey blue and ochre palette, thick impasto brushwork, mist over the sea, coconut palms, vintage 1970s Southeast Asian art",
    featured: true,
  },
  {
    slug: "thousand-character-fragment",
    title: { zh: "千字文残卷", en: "Fragment of the Thousand Character Classic" },
    artistSlug: "shen-shiquan",
    category: "calligraphy",
    era: "qing",
    grade: "treasure",
    year: "1896",
    medium: { zh: "水墨纸本", en: "Ink on paper" },
    dimensions: "28 × 186 cm",
    accession: "CCPA-1999-001",
    summary: {
      zh: "沈石泉晚年楷书《千字文》残卷，存二百三十七字，结体宽博，是研究清末闽中楷法的重要样本。",
      en: "A late-life fragment of Shen Shiquan's regular-script Thousand Character Classic, 237 characters surviving — an important sample of late Qing Fujian regular script.",
    },
    appreciation: {
      zh: "纸本已泛黄，界格犹存。字径约四厘米，横细竖重，起笔藏锋，收笔含蓄。第五行「露结为霜」四字略有漫漶，反添时间痕迹。卷后有朱文收藏印三方，其中「侯官沈氏」一印可确认为其自用印。",
      en: "The paper has yellowed but its ruled grid survives. Characters about four centimetres wide show thin horizontals and heavy verticals, hidden entries and restrained exits. A faintly damaged line at 'dew congeals to frost' only deepens the sense of time. Three red collector seals follow, one identifiable as the artist's own.",
    },
    provenance: {
      zh: "1999 年由沈氏后人让渡，为书画院编号第一号藏品。",
      en: "Transferred by the Shen family in 1999; the Academy's first accessioned work.",
    },
    tags: [
      { zh: "清代书法", en: "Qing calligraphy" },
      { zh: "楷书", en: "Regular script" },
      { zh: "镇馆之宝", en: "Masterwork" },
    ],
    imagePrompt:
      "Qing dynasty Chinese calligraphy in regular script, aged yellowed paper with faint ruled lines, red collector seals, museum documentation photograph, raking light revealing paper texture",
  },
  {
    slug: "rain-tree-iii",
    title: { zh: "雨树系列之三", en: "Rain Tree III" },
    artistSlug: "he-qiyuan",
    category: "painting",
    era: "contemporary",
    grade: "guest",
    year: "2021",
    medium: { zh: "水墨、宣纸拼贴", en: "Ink and paper collage" },
    dimensions: "150 × 200 cm",
    accession: "CCPA-2021-044",
    summary: {
      zh: "何启元以雨树的冠层为母题，将水墨泼洒与纸本拼贴并置，讨论城市中「自然」的碎片化。",
      en: "He Qiyuan takes the rain tree canopy as motif, juxtaposing splashed ink with paper collage to question the fragmentation of nature in the city.",
    },
    appreciation: {
      zh: "画面由七张宣纸拼合而成，接缝被刻意保留。墨色在纸上晕开后又以刀片刮出枝干，形成从深处浮出的结构。远看是树冠，近看则是城市地图般的孔洞与路径。",
      en: "Seven sheets of xuan paper are joined with seams deliberately visible. Ink bleeds and is then scraped with a blade to reveal branches, a structure surfacing from depth. From afar it is a canopy; up close, a map of urban holes and paths.",
    },
    provenance: {
      zh: "2022 年由艺术家借展。",
      en: "Loaned by the artist in 2022.",
    },
    tags: [
      { zh: "当代水墨", en: "Contemporary ink" },
      { zh: "特邀参展", en: "Guest work" },
    ],
    imagePrompt:
      "Large contemporary ink artwork of a rain tree canopy, splashed black ink and collaged rice paper with visible seams, abstract organic forms, gallery installation photograph",
    onView: true,
  },
  {
    slug: "orchid-pavilion",
    title: { zh: "兰亭修禊图", en: "Gathering at the Orchid Pavilion" },
    artistSlug: "chen-molin",
    category: "painting",
    era: "modern",
    grade: "fine",
    year: "1956",
    medium: { zh: "水墨设色绢本", en: "Ink and colour on silk" },
    dimensions: "42 × 168 cm",
    accession: "CCPA-1956-007",
    summary: {
      zh: "陈墨林早年人物山水合璧之作，写王羲之兰亭雅集故事，人物虽小而行止分明。",
      en: "An early figure-and-landscape composition depicting Wang Xizhi's Orchid Pavilion gathering; the figures are small yet each posture is distinct.",
    },
    appreciation: {
      zh: "绢本设色温润，山石以青绿浅绛相间，曲水自右上蜿蜒而下，42 位文人沿水而坐。画家以极细的线描交代人物动态，衣纹用高古游丝描，树法则参元人笔意。",
      en: "Warm colours on silk, mountains in blue-green and light ochre, a winding stream descending from upper right with forty-two scholars seated along it. Extremely fine line work describes each figure, drapery in archaic thread-like strokes, trees recalling Yuan masters.",
    },
    provenance: {
      zh: "1998 年由画家本人捐赠。",
      en: "Donated by the artist in 1998.",
    },
    tags: [
      { zh: "人物", en: "Figures" },
      { zh: "青绿山水", en: "Blue-green landscape" },
    ],
    imagePrompt:
      "Traditional Chinese painting on silk of scholars gathered along a winding stream in a bamboo grove, blue-green mountains, fine line work, elegant antique handscroll, museum lighting",
  },
  {
    slug: "seal-script-couplet",
    title: { zh: "篆书七言联", en: "Seal Script Couplet" },
    artistSlug: "zhou-muzhi",
    category: "calligraphy",
    era: "contemporary",
    grade: "regular",
    year: "2008",
    medium: { zh: "水墨纸本对联", en: "Ink on paper, couplet" },
    dimensions: "138 × 34 cm × 2",
    accession: "CCPA-2008-022",
    summary: {
      zh: "「雨过琴书润，风来翰墨香」，周慕之以小篆书于洒金笺，线条圆融，为其篆书代表。",
      en: "'After rain the qin and books are damp; when wind comes the ink smells sweet' — a couplet in small seal script on gold-flecked paper.",
    },
    appreciation: {
      zh: "用笔中锋到底，起收皆圆，结字取汉篆之方整而略参秦诏版之错落。洒金笺的细碎金点与浓墨形成微妙对比，装裱用米色绫边，整体气息温雅。",
      en: "Centred-tip brushwork throughout, rounded at both ends; character structures follow Han seal script's squareness with a little of the Qin edict's irregularity. Gold flecks in the paper play against dense ink, mounted with cream silk borders.",
    },
    provenance: {
      zh: "2010 年由作者捐赠。",
      en: "Donated by the artist in 2010.",
    },
    tags: [
      { zh: "篆书", en: "Seal script" },
      { zh: "对联", en: "Couplet" },
    ],
    imagePrompt:
      "Chinese seal script couplet calligraphy on gold-flecked paper, two vertical scrolls, rounded ancient characters in dense black ink, red seals, elegant mounting, museum photograph",
  },
  {
    slug: "night-red-cliff",
    title: { zh: "赤壁夜游", en: "Night Boating at Red Cliff" },
    artistSlug: "su-manqing",
    category: "painting",
    era: "contemporary",
    grade: "fine",
    year: "2012",
    medium: { zh: "水墨设色纸本", en: "Ink and colour on paper" },
    dimensions: "68 × 136 cm",
    accession: "CCPA-2012-027",
    summary: {
      zh: "取苏轼《赤壁赋》意境，以极简的墨色写出江天月色，一叶小舟位于画面偏右，是全幅唯一的暖色。",
      en: "After Su Shi's 'Ode to the Red Cliff': river and moon rendered in minimal ink, with a single boat — the only warm tone in the picture — placed right of centre.",
    },
    appreciation: {
      zh: "画家舍弃了赤壁的实景，只留一道横向的崖影与大片空江。月光以留白呈现，水纹用极淡的线勾出。舟中三人仅以三笔点出，衣色微赭。整幅作品将叙事降到最低，把空间留给观者。",
      en: "The cliff itself is omitted: one horizontal shadow and a vast empty river remain. Moonlight is white space; water is drawn in the palest lines. Three figures in the boat are three dots of pale ochre. Narrative is reduced to a minimum, leaving space to the viewer.",
    },
    provenance: {
      zh: "2013 年入藏。",
      en: "Acquired in 2013.",
    },
    tags: [
      { zh: "山水", en: "Landscape" },
      { zh: "文人意趣", en: "Literati" },
    ],
    imagePrompt:
      "Minimal Chinese ink painting of a vast moonlit river at night, faint cliff silhouette, tiny boat with three figures, large empty space, pale ink washes, poetic atmosphere",
  },
  {
    slug: "nanyang-flower-market",
    title: { zh: "南洋花市", en: "Nanyang Flower Market" },
    artistSlug: "huang-nanshan",
    category: "oil",
    era: "modern",
    grade: "regular",
    year: "1965",
    medium: { zh: "油彩画布", en: "Oil on canvas" },
    dimensions: "76 × 101 cm",
    accession: "CCPA-1965-011",
    summary: {
      zh: "以新加坡早期花市为题的市井写生，红、绿、黄三色并置，是南洋油画运动「在地色彩」主张的典型。",
      en: "A street-market scene from early Singapore, red, green and yellow set side by side — typical of the Nanyang movement's argument for local colour.",
    },
    appreciation: {
      zh: "画面以密集的摊位构成，透视被刻意压缩，观者仿佛置身人群。画家用大笔触直接施色，花瓣与蔬菜几乎成为色块；人物面容不作细写，仅以姿态传达喧闹。",
      en: "Dense stalls compress perspective so the viewer stands inside the crowd. Colour is applied in broad strokes, petals and vegetables becoming blocks; faces are left undescribed, the noise carried by posture alone.",
    },
    provenance: {
      zh: "2005 年入藏。",
      en: "Acquired in 2005.",
    },
    tags: [
      { zh: "南洋油画", en: "Nanyang oil" },
      { zh: "市井", en: "Street life" },
    ],
    imagePrompt:
      "Vibrant Nanyang school oil painting of a bustling Singapore flower market in the 1960s, dense stalls, bold red green and yellow brushstrokes, compressed perspective, thick paint texture",
  },
  {
    slug: "cursive-own-poem",
    title: { zh: "草书自作诗", en: "Cursive Script: Own Poem" },
    artistSlug: "lin-yanqiu",
    category: "calligraphy",
    era: "republic",
    grade: "fine",
    year: "1948",
    medium: { zh: "水墨纸本", en: "Ink on paper" },
    dimensions: "96 × 45 cm",
    accession: "CCPA-1948-006",
    summary: {
      zh: "录其南来后所作七绝一首，草法连绵，墨色由浓至枯，可见其晚年心境。",
      en: "A seven-character quatrain written after his move south; cursive forms link continuously as ink moves from dense to dry, revealing his later state of mind.",
    },
    appreciation: {
      zh: "首行尚守字距，第二行起笔势加快，至末行「故乡何处」四字几不可辨，情绪与笔势同时抵达。枯笔处见飞白，是纸张与速度共同留下的痕迹。",
      en: "The first line keeps its spacing, the second accelerates, and by the last line 'where is my homeland' is almost illegible — emotion and brush arriving together. Flying-white dry strokes record paper and speed at once.",
    },
    provenance: {
      zh: "林氏家属旧藏，2011 年入藏。",
      en: "From the artist's family; acquired in 2011.",
    },
    tags: [
      { zh: "草书", en: "Cursive script" },
      { zh: "民国书法", en: "Republican calligraphy" },
    ],
    imagePrompt:
      "Chinese cursive calligraphy on aged paper, fluid linked characters, ink fading from dark to dry brush, red seal, expressive brushwork, museum documentation photo",
  },
  {
    slug: "spring-lion-city",
    title: { zh: "狮城春晓", en: "Spring Dawn over the Lion City" },
    artistSlug: "he-qiyuan",
    category: "painting",
    era: "contemporary",
    grade: "guest",
    year: "2019",
    medium: { zh: "水墨设色纸本", en: "Ink and colour on paper" },
    dimensions: "120 × 240 cm",
    accession: "CCPA-2019-039",
    summary: {
      zh: "以俯瞰视角描绘清晨的新加坡河与组屋群，水墨与浅绛并用，是何启元「城市山水」系列的重要作品。",
      en: "An aerial view of the Singapore River and HDB blocks at dawn, in ink and light ochre — a key work in He Qiyuan's 'urban landscape' series.",
    },
    appreciation: {
      zh: "画面将传统山水的高远法用于城市：前景是河口的货船，中景是密集的组屋，远景则是淡墨晕出的天际线。画家以赭石点染窗光，使画面在清晨的灰蓝中保有温度。",
      en: "The high-distance method of traditional landscape is applied to the city: barges at the river mouth, dense housing in the middle ground, a skyline dissolved in pale ink beyond. Ochre touches for lit windows keep warmth inside the grey-blue dawn.",
    },
    provenance: {
      zh: "2020 年由艺术家借展。",
      en: "Loaned by the artist in 2020.",
    },
    tags: [
      { zh: "城市山水", en: "Urban landscape" },
      { zh: "特邀参展", en: "Guest work" },
    ],
    imagePrompt:
      "Contemporary Chinese ink painting of Singapore skyline at dawn viewed from above, HDB blocks and river, pale ink washes with ochre accents, misty atmosphere, large format",
    onView: true,
  },
];

export function getArtwork(slug: string) {
  return artworks.find((artwork) => artwork.slug === slug);
}

export function artworksByArtist(slug: string) {
  return artworks.filter((artwork) => artwork.artistSlug === slug);
}

export function featuredArtworks() {
  return artworks.filter((artwork) => artwork.featured);
}
