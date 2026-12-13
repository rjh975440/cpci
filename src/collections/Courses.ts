import type { CollectionConfig } from "payload";

import { authenticated, localizedText, localizedTextarea, slugField, statusField } from "./shared";
import { revalidateAfterChange, revalidateAfterDelete } from "./revalidate";

export const Courses: CollectionConfig = {
  slug: "courses",
  labels: { singular: "课程", plural: "课程" },
  admin: {
    useAsTitle: "name",
    group: "教学",
    defaultColumns: ["name", "subject", "audience", "format", "status"],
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
    localizedText("name", { required: true, label: "课程名称" }),
    slugField(),
    {
      name: "subject",
      type: "select",
      required: true,
      label: "科目",
      options: [
        { label: "书法", value: "calligraphy" },
        { label: "国画", value: "painting" },
        { label: "篆刻", value: "seal" },
      ],
    },
    {
      name: "audience",
      type: "select",
      required: true,
      label: "招生对象",
      options: [
        { label: "少儿", value: "kids" },
        { label: "青少年", value: "teen" },
        { label: "成人", value: "adult" },
        { label: "教师研修", value: "teacher" },
        { label: "企业定制", value: "corporate" },
      ],
    },
    {
      name: "format",
      type: "select",
      required: true,
      label: "授课形式",
      options: [
        { label: "小组课", value: "group" },
        { label: "一对一", value: "private" },
        { label: "线上课", value: "online" },
        { label: "密集工作坊", value: "intensive" },
      ],
    },
    localizedTextarea("summary", { label: "事实摘要", required: true }),
    {
      name: "goals",
      type: "array",
      localized: true,
      label: "教学目标",
      labels: { singular: "目标", plural: "目标" },
      fields: [{ name: "text", type: "text", required: true, label: "目标" }],
    },
    {
      name: "outline",
      type: "array",
      localized: true,
      label: "课程大纲",
      labels: { singular: "阶段", plural: "阶段" },
      fields: [
        { name: "title", type: "text", required: true, label: "阶段标题" },
        { name: "desc", type: "textarea", label: "阶段说明" },
      ],
    },
    { name: "teacher", type: "relationship", relationTo: "artists", label: "授课老师" },
    { name: "tuition", type: "text", label: "学费" },
    localizedTextarea("materials", { label: "材料说明" }),
    {
      name: "faq",
      type: "array",
      localized: true,
      label: "常见问题",
      labels: { singular: "问答", plural: "问答" },
      fields: [
        { name: "q", type: "text", required: true, label: "问题" },
        { name: "a", type: "textarea", required: true, label: "回答" },
      ],
    },
    { name: "image", type: "upload", relationTo: "media", label: "封面图" },
    { name: "imagePrompt", type: "textarea", label: "封面生成描述" },
    statusField(),
  ],
};
