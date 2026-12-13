import type { CollectionConfig } from "payload";

import { authenticated } from "./shared";

export const Inquiries: CollectionConfig = {
  slug: "inquiries",
  labels: { singular: "留言", plural: "留言" },
  admin: {
    useAsTitle: "name",
    group: "教学",
    defaultColumns: ["name", "type", "email", "status", "createdAt"],
    description: "前台联系表单留言，仅管理员可见。",
  },
  access: {
    read: authenticated,
    create: () => true,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    {
      name: "type",
      type: "select",
      label: "类型",
      defaultValue: "general",
      options: [
        { label: "一般咨询", value: "general" },
        { label: "藏品交流", value: "collection" },
        { label: "合作洽谈", value: "partnership" },
        { label: "艺术家入驻", value: "artist" },
        { label: "到馆预约", value: "visit" },
      ],
    },
    { name: "name", type: "text", required: true, label: "姓名" },
    { name: "email", type: "email", required: true, label: "邮箱" },
    { name: "phone", type: "text", label: "电话" },
    { name: "message", type: "textarea", required: true, label: "内容" },
    { name: "sourcePage", type: "text", label: "来源页" },
    {
      name: "status",
      type: "select",
      label: "处理状态",
      defaultValue: "new",
      options: [
        { label: "待处理", value: "new" },
        { label: "处理中", value: "in-progress" },
        { label: "已回复", value: "done" },
      ],
      admin: { position: "sidebar" },
    },
    { name: "notes", type: "textarea", label: "处理备注" },
  ],
};
