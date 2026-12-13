import type { CollectionConfig } from "payload";

import { authenticated, localizedText, localizedTextarea, slugField, statusField } from "./shared";
import { revalidateAfterChange, revalidateAfterDelete } from "./revalidate";

export const News: CollectionConfig = {
  slug: "news",
  labels: { singular: "院务动态", plural: "院务动态" },
  admin: {
    useAsTitle: "title",
    group: "内容",
    defaultColumns: ["title", "category", "publishedAt", "status"],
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
    localizedText("title", { required: true, label: "标题" }),
    slugField(),
    {
      name: "category",
      type: "select",
      required: true,
      label: "分类",
      options: [
        { label: "院内雅集", value: "gathering" },
        { label: "对外交流", value: "exchange" },
        { label: "展览纪事", value: "exhibition" },
        { label: "书画知识", value: "knowledge" },
        { label: "荣誉奖项", value: "award" },
      ],
    },
    { name: "publishedAt", type: "date", required: true, label: "发布时间", admin: { date: { pickerAppearance: "dayOnly" } } },
    localizedText("author", { label: "作者 / 部门" }),
    localizedTextarea("excerpt", { label: "摘要", required: true }),
    { name: "body", type: "richText", localized: true, label: "正文" },
    { name: "cover", type: "upload", relationTo: "media", label: "封面图" },
    { name: "coverPrompt", type: "textarea", label: "封面生成描述" },
    statusField(),
  ],
};
