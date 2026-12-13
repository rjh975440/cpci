import type { CollectionConfig } from "payload";

import { authenticated, localizedText, localizedTextarea, slugField } from "./shared";
import { revalidateAfterChange, revalidateAfterDelete } from "./revalidate";

export const Exhibitions: CollectionConfig = {
  slug: "exhibitions",
  labels: { singular: "展览", plural: "展览" },
  admin: {
    useAsTitle: "title",
    group: "内容",
    defaultColumns: ["title", "type", "startDate", "endDate"],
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
    localizedText("title", { required: true, label: "展览名称" }),
    slugField(),
    {
      name: "type",
      type: "select",
      required: true,
      label: "状态",
      options: [
        { label: "进行中", value: "current" },
        { label: "即将开幕", value: "upcoming" },
        { label: "过往展览", value: "past" },
      ],
    },
    { name: "startDate", type: "date", required: true, label: "开幕日期", admin: { date: { pickerAppearance: "dayOnly" } } },
    { name: "endDate", type: "date", required: true, label: "闭幕日期", admin: { date: { pickerAppearance: "dayOnly" } } },
    localizedText("venue", { label: "地点" }),
    localizedTextarea("intro", { label: "展览介绍", required: true }),
    { name: "poster", type: "upload", relationTo: "media", label: "海报" },
    { name: "posterPrompt", type: "textarea", label: "海报生成描述" },
    { name: "artworks", type: "relationship", relationTo: "artworks", hasMany: true, label: "展出作品" },
    { name: "registrationOpen", type: "checkbox", label: "开放活动报名", defaultValue: false },
  ],
};
