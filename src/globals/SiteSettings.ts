import type { GlobalConfig } from "payload";

import { authenticated, localizedText, localizedTextarea } from "../collections/shared";
import { revalidateGlobalAfterChange } from "../collections/revalidate";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "站点设置",
  admin: { group: "系统" },
  access: {
    read: () => true,
    update: authenticated,
  },
  hooks: {
    afterChange: [revalidateGlobalAfterChange],
  },
  fields: [
    localizedText("siteName", { required: true, label: "院名" }),
    localizedText("tagline", { label: "一句话简介" }),
    localizedTextarea("description", { label: "机构描述", admin: { description: "用于搜索引擎与 AI 引用的机构事实描述。" } }),
    { name: "foundedYear", type: "text", label: "成立年份" },
    {
      name: "contact",
      type: "group",
      label: "联系方式（NAP）",
      fields: [
        { name: "phone", type: "text", label: "电话" },
        { name: "email", type: "email", label: "邮箱" },
        localizedTextarea("address", { label: "地址" }),
        localizedTextarea("hours", { label: "开放时间" }),
      ],
    },
    {
      name: "social",
      type: "array",
      label: "社交与地图",
      labels: { singular: "链接", plural: "链接" },
      fields: [
        { name: "label", type: "text", required: true, label: "名称" },
        { name: "url", type: "text", required: true, label: "链接" },
      ],
    },
    {
      name: "banners",
      type: "group",
      label: "栏目横幅",
      admin: {
        description: "各栏目页顶部的横幅图。留空时使用品牌色渐变，不会出现空图。",
      },
      fields: [
        { name: "collection", type: "upload", relationTo: "media", label: "藏品馆藏" },
        { name: "artists", type: "upload", relationTo: "media", label: "名家风采" },
        { name: "courses", type: "upload", relationTo: "media", label: "教学培训" },
        { name: "exhibitions", type: "upload", relationTo: "media", label: "展览活动" },
        { name: "news", type: "upload", relationTo: "media", label: "院务动态" },
        { name: "gallery", type: "upload", relationTo: "media", label: "线上展厅" },
        { name: "about", type: "upload", relationTo: "media", label: "关于我们" },
        { name: "contact", type: "upload", relationTo: "media", label: "联系我们" },
      ],
    },
    {
      name: "sectionTexts",
      type: "group",
      label: "栏目文案",
      admin: {
        description:
          "各栏目页横幅的标题与描述。中英文可分别填写；留空时自动使用系统默认文案。",
      },
      fields: [
        {
          type: "group",
          name: "collection",
          label: "藏品馆藏",
          fields: [
            localizedText("title", { label: "标题" }),
            localizedTextarea("description", { label: "描述" }),
          ],
        },
        {
          type: "group",
          name: "artists",
          label: "名家风采",
          fields: [
            localizedText("title", { label: "标题" }),
            localizedTextarea("description", { label: "描述" }),
          ],
        },
        {
          type: "group",
          name: "courses",
          label: "教学培训",
          fields: [
            localizedText("title", { label: "标题" }),
            localizedTextarea("description", { label: "描述" }),
          ],
        },
        {
          type: "group",
          name: "exhibitions",
          label: "展览活动",
          fields: [
            localizedText("title", { label: "标题" }),
            localizedTextarea("description", { label: "描述" }),
          ],
        },
        {
          type: "group",
          name: "news",
          label: "院务动态",
          fields: [
            localizedText("title", { label: "标题" }),
            localizedTextarea("description", { label: "描述" }),
          ],
        },
        {
          type: "group",
          name: "gallery",
          label: "线上展厅",
          fields: [
            localizedText("title", { label: "标题" }),
            localizedTextarea("description", { label: "描述" }),
          ],
        },
        {
          type: "group",
          name: "about",
          label: "关于我们",
          fields: [
            localizedText("title", { label: "标题" }),
            localizedTextarea("description", { label: "描述" }),
          ],
        },
        {
          type: "group",
          name: "contact",
          label: "联系我们",
          fields: [
            localizedText("title", { label: "标题" }),
            localizedTextarea("description", { label: "描述" }),
          ],
        },
      ],
    },
    {
      name: "seo",
      type: "group",
      label: "默认 SEO",
      fields: [
        localizedText("title", { label: "标题" }),
        localizedTextarea("description", { label: "描述" }),
      ],
    },
  ],
};
