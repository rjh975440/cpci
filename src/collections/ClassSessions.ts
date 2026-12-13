import type { CollectionConfig } from "payload";

import { anyone, authenticated, localizedText } from "./shared";
import { revalidateAfterChange, revalidateAfterDelete } from "./revalidate";

export const ClassSessions: CollectionConfig = {
  slug: "class-sessions",
  labels: { singular: "班期", plural: "班期" },
  admin: {
    useAsTitle: "name",
    group: "教学",
    defaultColumns: ["name", "course", "startDate", "capacity", "enrolled", "status"],
  },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
  fields: [
    { name: "course", type: "relationship", relationTo: "courses", required: true, label: "所属课程" },
    localizedText("name", { required: true, label: "班期名称" }),
    { name: "startDate", type: "date", required: true, label: "开课日期", admin: { date: { pickerAppearance: "dayOnly" } } },
    { name: "endDate", type: "date", required: true, label: "结课日期", admin: { date: { pickerAppearance: "dayOnly" } } },
    localizedText("time", { label: "上课时间" }),
    localizedText("venue", { label: "上课地点" }),
    { name: "capacity", type: "number", required: true, label: "名额", defaultValue: 12, min: 1 },
    { name: "enrolled", type: "number", label: "已报名", defaultValue: 0, min: 0 },
    { name: "fee", type: "text", label: "学费" },
    { name: "deadline", type: "date", label: "报名截止", admin: { date: { pickerAppearance: "dayOnly" } } },
    {
      name: "status",
      type: "select",
      label: "状态",
      defaultValue: "open",
      options: [
        { label: "报名中", value: "open" },
        { label: "已满额", value: "full" },
        { label: "已截止", value: "closed" },
      ],
      admin: { position: "sidebar" },
    },
  ],
};
