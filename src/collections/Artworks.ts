import type { CollectionConfig } from "payload";

import { authenticated, localizedText, localizedTextarea, slugField } from "./shared";
import { revalidateAfterChange, revalidateAfterDelete } from "./revalidate";

export const Artworks: CollectionConfig = {
  slug: "artworks",
  labels: { singular: "藏品", plural: "藏品" },
  admin: {
    useAsTitle: "title",
    group: "内容",
    defaultColumns: ["title", "artist", "category", "grade", "status"],
    description: "馆藏书画作品。中英文需分别填写，缺失时前台回退中文。",
  },
  access: {
    read: () => true,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
  fields: [
    localizedText("title", { required: true, label: "作品名称" }),
    slugField(),
    {
      name: "artist",
      type: "relationship",
      relationTo: "artists",
      required: true,
      label: "作者",
    },
    {
      name: "category",
      type: "select",
      required: true,
      label: "品类",
      options: [
        { label: "书法", value: "calligraphy" },
        { label: "国画", value: "painting" },
        { label: "油画", value: "oil" },
        { label: "文玩", value: "cultural" },
      ],
    },
    {
      name: "era",
      type: "select",
      required: true,
      label: "年代",
      options: [
        { label: "清代", value: "qing" },
        { label: "民国", value: "republic" },
        { label: "现代", value: "modern" },
        { label: "当代", value: "contemporary" },
      ],
    },
    {
      name: "grade",
      type: "select",
      required: true,
      label: "等级",
      options: [
        { label: "镇馆之宝", value: "treasure" },
        { label: "精品", value: "fine" },
        { label: "一般藏品", value: "regular" },
        { label: "交流作品", value: "guest" },
      ],
    },
    { name: "year", type: "text", label: "创作年份" },
    localizedText("medium", { label: "材质" }),
    { name: "dimensions", type: "text", label: "尺寸", admin: { description: "格式：68 × 45 cm" } },
    { name: "accession", type: "text", label: "登录号", admin: { description: "格式：CCPA-1968-012" } },
    localizedTextarea("summary", { label: "事实摘要", required: true }),
    localizedTextarea("appreciation", { label: "艺术赏析" }),
    localizedTextarea("provenance", { label: "来源与入藏" }),
    {
      name: "tags",
      type: "array",
      // Localized array: saving one language must not replace the other
      // language's tags (a shared array drops the missing locale rows).
      localized: true,
      label: "标签",
      labels: { singular: "标签", plural: "标签" },
      fields: [{ name: "label", type: "text", required: true, label: "标签文字" }],
    },
    { name: "image", type: "upload", relationTo: "media", label: "主图" },
    { name: "detailImages", type: "upload", relationTo: "media", hasMany: true, label: "细节图" },
    { name: "imagePrompt", type: "textarea", label: "主图生成描述" },
    { name: "featured", type: "checkbox", label: "首页推荐", defaultValue: false, admin: { position: "sidebar" } },
    { name: "onView", type: "checkbox", label: "正在展出", defaultValue: false, admin: { position: "sidebar" } },
    {
      name: "status",
      type: "select",
      label: "状态",
      defaultValue: "published",
      options: [
        { label: "草稿", value: "draft" },
        { label: "已发布", value: "published" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "seo",
      type: "group",
      label: "SEO",
      fields: [
        localizedText("title", { label: "标题" }),
        localizedTextarea("description", { label: "描述" }),
      ],
    },
  ],
};
