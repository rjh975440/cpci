import type { GlobalConfig } from "payload";

import { authenticated, localizedText, localizedTextarea } from "../collections/shared";
import { revalidateGlobalAfterChange } from "../collections/revalidate";

export const AboutPage: GlobalConfig = {
  slug: "about-page",
  label: "关于我们",
  admin: { group: "内容" },
  access: {
    read: () => true,
    update: authenticated,
  },
  hooks: {
    afterChange: [revalidateGlobalAfterChange],
  },
  fields: [
    localizedTextarea("intro", { label: "机构简介", required: true }),
    {
      name: "history",
      type: "array",
      localized: true,
      label: "院史",
      labels: { singular: "段落", plural: "段落" },
      fields: [{ name: "text", type: "textarea", required: true, label: "段落" }],
    },
    {
      name: "milestones",
      type: "array",
      localized: true,
      label: "里程碑",
      labels: { singular: "节点", plural: "节点" },
      fields: [
        { name: "year", type: "text", required: true, label: "年份" },
        { name: "text", type: "textarea", required: true, label: "事件" },
      ],
    },
    {
      name: "structure",
      type: "array",
      localized: true,
      label: "组织架构",
      labels: { singular: "条目", plural: "条目" },
      fields: [
        { name: "role", type: "text", required: true, label: "职务" },
        { name: "name", type: "text", required: true, label: "任职" },
      ],
    },
    {
      name: "honors",
      type: "array",
      localized: true,
      label: "荣誉",
      labels: { singular: "荣誉", plural: "荣誉" },
      fields: [{ name: "text", type: "text", required: true, label: "内容" }],
    },
    {
      name: "partners",
      type: "array",
      localized: true,
      label: "合作机构",
      labels: { singular: "机构", plural: "机构" },
      fields: [{ name: "name", type: "text", required: true, label: "机构名称" }],
    },
    {
      name: "venueImages",
      type: "upload",
      relationTo: "media",
      hasMany: true,
      label: "场馆图片",
      maxRows: 3,
    },
    {
      name: "venuePrompts",
      type: "array",
      label: "场馆图生成描述",
      labels: { singular: "描述", plural: "描述" },
      fields: [{ name: "prompt", type: "textarea", required: true, label: "描述" }],
    },
  ],
};
