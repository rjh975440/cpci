import type { CollectionConfig } from "payload";

import { authenticated } from "./shared";

export const Enrollments: CollectionConfig = {
  slug: "enrollments",
  labels: { singular: "报名", plural: "报名" },
  admin: {
    useAsTitle: "studentName",
    group: "教学",
    defaultColumns: ["studentName", "session", "type", "status", "createdAt"],
    description: "学员报名记录，仅管理员与教务可见。",
  },
  access: {
    read: authenticated,
    create: () => true,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    { name: "session", type: "relationship", relationTo: "class-sessions", required: true, label: "班期" },
    { name: "studentName", type: "text", required: true, label: "学员姓名" },
    { name: "age", type: "text", label: "年龄" },
    {
      name: "experience",
      type: "select",
      label: "基础",
      options: [
        { label: "零基础", value: "none" },
        { label: "入门", value: "beginner" },
        { label: "有一定基础", value: "intermediate" },
        { label: "进阶", value: "advanced" },
      ],
    },
    { name: "contactName", type: "text", label: "联系人" },
    { name: "phone", type: "text", required: true, label: "电话" },
    { name: "email", type: "email", label: "邮箱" },
    { name: "wechat", type: "text", label: "微信" },
    {
      name: "type",
      type: "select",
      label: "报名类型",
      defaultValue: "formal",
      options: [
        { label: "正式报名", value: "formal" },
        { label: "试听", value: "trial" },
      ],
    },
    {
      name: "status",
      type: "select",
      label: "处理状态",
      defaultValue: "new",
      options: [
        { label: "待确认", value: "new" },
        { label: "已确认", value: "confirmed" },
        { label: "已缴费", value: "paid" },
        { label: "候补", value: "waitlisted" },
        { label: "已取消", value: "cancelled" },
      ],
      admin: { position: "sidebar" },
    },
    { name: "notes", type: "textarea", label: "备注" },
    { name: "privacyConsentAt", type: "date", label: "隐私同意时间" },
  ],
};
