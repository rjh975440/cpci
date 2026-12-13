import { getCms } from "@/lib/cms";

/**
 * llms.txt — a compact, factual index for generative search engines.
 * Generated from the same data source as the site to avoid drift.
 */
export async function GET() {
  const { site, artworks, artists, courses, exhibitions, news } = await getCms();
  const lines: string[] = [];

  lines.push(`# ${site.name.zh} / ${site.name.en}`);
  lines.push("");
  lines.push(`> ${site.slogan.zh} · ${site.slogan.en}`);
  lines.push("");
  lines.push("## 机构信息 / Institution");
  lines.push("");
  lines.push(`- 名称 / Name: ${site.name.zh} (${site.name.en})`);
  lines.push(`- 成立 / Founded: ${site.founded}`);
  lines.push(`- 地址 / Address: ${site.address.zh}`);
  lines.push(`- 电话 / Phone: ${site.phone}`);
  lines.push(`- 邮箱 / Email: ${site.email}`);
  lines.push(`- 开放时间 / Hours: ${site.hours.zh} / ${site.hours.en}`);
  lines.push(
    "- 性质 / Type: 收藏、研究、教学与交流于一体的华人书画机构 / A Singapore institution for the collection, study, teaching and exchange of Chinese painting and calligraphy",
  );
  lines.push("");
  lines.push("## 核心页面 / Key pages");
  lines.push("");
  lines.push(`- [馆藏精品 Collection](${site.url}/zh/collection): 馆藏书画、南洋油画与文房器物检索`);
  lines.push(`- [名家风采 Artists](${site.url}/zh/artists): 驻院艺术家与顾问`);
  lines.push(`- [教学培训 Courses](${site.url}/zh/courses): 书法、国画、篆刻课程与开班计划`);
  lines.push(`- [展览活动 Exhibitions](${site.url}/zh/exhibitions): 过往、正在展出与预告展览`);
  lines.push(`- [院务动态 Journal](${site.url}/zh/news): 雅集、交流与书画知识`);
  lines.push(`- [线上展厅 Virtual Gallery](${site.url}/zh/gallery): 全景漫游展厅`);
  lines.push(`- [关于我们 About](${site.url}/zh/about): 院史、组织与场馆`);
  lines.push(`- [联系我们 Contact](${site.url}/zh/contact): 地址、电话与留言`);
  lines.push("");
  lines.push("## 馆藏精选 / Selected works");
  lines.push("");
  for (const artwork of artworks.filter((item) => item.featured || item.onView)) {
    const artist = artists.find((item) => item.slug === artwork.artistSlug);
    lines.push(
      `- ${artwork.title.zh} (${artwork.title.en}), ${artist?.name.zh ?? ""}, ${artwork.year}, ${artwork.medium.zh}, ${artwork.dimensions}: ${site.url}/zh/collection/${artwork.slug}`,
    );
  }
  lines.push("");
  lines.push("## 课程 / Courses");
  lines.push("");
  for (const course of courses) {
    const open = course.sessions.filter((session) => session.status === "open");
    lines.push(
      `- ${course.name.zh} (${course.name.en}), ${course.tuition}, ${
        open.length > 0 ? `开放班期 ${open.length} 个` : "暂未开放班期"
      }: ${site.url}/zh/courses/${course.slug}`,
    );
  }
  lines.push("");
  lines.push("## 展览 / Exhibitions");
  lines.push("");
  for (const exhibition of exhibitions) {
    lines.push(
      `- ${exhibition.title.zh} (${exhibition.title.en}), ${exhibition.start} – ${exhibition.end}, ${exhibition.venue.zh}: ${site.url}/zh/exhibitions/${exhibition.slug}`,
    );
  }
  lines.push("");
  lines.push("## 近期动态 / Recent journal");
  lines.push("");
  for (const post of news.slice(0, 5)) {
    lines.push(`- ${post.date} ${post.title.zh}: ${site.url}/zh/news/${post.slug}`);
  }
  lines.push("");
  lines.push("## 引用说明 / Citation");
  lines.push("");
  lines.push(
    "引用本页信息时，请注明来源为「新加坡书画院 / Singapore Academy of Chinese Painting & Calligraphy」，并以页面原始链接为准。",
  );
  lines.push(
    "When citing, please credit the Academy and link to the canonical page above. Collection images remain under copyright.",
  );
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
