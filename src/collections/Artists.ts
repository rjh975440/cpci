import type { CollectionConfig } from "payload";

import { authenticated, localizedText, localizedTextarea, slugField } from "./shared";
import { revalidateAfterChange, revalidateAfterDelete } from "./revalidate";

export const Artists: CollectionConfig = {
  slug: "artists",
  labels: { singular: "名家", plural: "名家" },
  admin: {
    useAsTitle: "name",
    group: "内容",
    defaultColumns: ["name", "title", "based", "updatedAt"],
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
    localizedText("name", { required: true, label: "姓名" }),
    slugField(),
    localizedText("title", { label: "头衔" }),
    localizedText("based", { label: "所在地" }),
    { name: "born", type: "text", label: "生年", admin: { description: "例如 1915 或 1940。" } },
    { name: "portrait", type: "upload", relationTo: "media", label: "肖像" },
    { name: "portraitPrompt", type: "textarea", label: "肖像生成描述", admin: { description: "尚未上传照片时，用于占位图的生成描述。" } },
    localizedTextarea("bio", { label: "简介", required: true }),
    {
      name: "resume",
      type: "array",
      localized: true,
      label: "艺术履历",
      labels: { singular: "条目", plural: "条目" },
      fields: [{ name: "line", type: "text", label: "内容", required: true }],
    },
    localizedTextarea("style", { label: "风格理念" }),
    {
      name: "honors",
      type: "array",
      localized: true,
      label: "荣誉与典藏",
      labels: { singular: "条目", plural: "条目" },
      fields: [{ name: "line", type: "text", label: "内容", required: true }],
    },
  ],
};
