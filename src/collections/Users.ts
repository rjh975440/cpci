import type { CollectionConfig } from "payload";

import { authenticated } from "./shared";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "管理员", plural: "管理员" },
  admin: {
    useAsTitle: "email",
    group: "系统",
    defaultColumns: ["name", "email", "role"],
  },
  auth: true,
  access: {
    read: authenticated,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
    admin: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: "name", type: "text", label: "姓名" },
    {
      name: "role",
      type: "select",
      label: "角色",
      defaultValue: "editor",
      options: [
        { label: "超级管理员", value: "admin" },
        { label: "编辑", value: "editor" },
        { label: "教务", value: "registrar" },
      ],
    },
  ],
};
