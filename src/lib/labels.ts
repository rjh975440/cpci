import type { L } from "./types";

const pair = (zh: string, en: string): L => ({ zh, en });

export const categoryLabels: Record<string, L> = {
  calligraphy: pair("书法", "Calligraphy"),
  painting: pair("国画", "Ink painting"),
  oil: pair("油画", "Oil painting"),
  cultural: pair("文房文创", "Scholar's objects"),
};

export const eraLabels: Record<string, L> = {
  qing: pair("清代", "Qing dynasty"),
  republic: pair("民国", "Republican era"),
  modern: pair("近现代", "Modern"),
  contemporary: pair("当代", "Contemporary"),
};

export const gradeLabels: Record<string, L> = {
  treasure: pair("镇馆之宝", "Masterwork"),
  fine: pair("精品典藏", "Fine collection"),
  regular: pair("常规收藏", "Collection"),
  guest: pair("特邀参展", "Guest work"),
};

export const subjectLabels: Record<string, L> = {
  calligraphy: pair("书法", "Calligraphy"),
  painting: pair("国画", "Ink painting"),
  seal: pair("篆刻", "Seal carving"),
};

export const audienceLabels: Record<string, L> = {
  kids: pair("少儿", "Children"),
  teen: pair("青少年", "Teens"),
  adult: pair("成人", "Adults"),
  teacher: pair("师资研修", "Teacher training"),
  corporate: pair("企业定制", "Corporate"),
};

export const formatLabels: Record<string, L> = {
  group: pair("线下小班", "Small group"),
  private: pair("一对一", "One to one"),
  online: pair("线上课程", "Online"),
  intensive: pair("集训", "Intensive"),
};

export const newsCategoryLabels: Record<string, L> = {
  gathering: pair("雅集纪实", "Gatherings"),
  exchange: pair("交流往来", "Exchanges"),
  exhibition: pair("展览资讯", "Exhibitions"),
  knowledge: pair("书画知识", "Essays"),
  award: pair("荣誉", "Honours"),
};

export const tourTypeLabels: Record<string, L> = {
  past: pair("过往展览", "Past"),
  current: pair("正在展出", "Now on view"),
  upcoming: pair("即将开幕", "Forthcoming"),
};

export function labelOf(map: Record<string, L>, key: string, locale: string) {
  const entry = map[key];
  if (!entry) return key;
  return entry[locale === "en" ? "en" : "zh"];
}
