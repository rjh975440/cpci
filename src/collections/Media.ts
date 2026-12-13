import path from "path";
import { fileURLToPath } from "url";
import type { CollectionConfig } from "payload";

import { anyone, authenticated } from "./shared";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "图片", plural: "图片" },
  admin: { group: "内容", description: "藏品图、名家肖像、封面与展厅全景。" },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  upload: {
    staticDir: path.resolve(dirname, "../../public/media"),
    mimeTypes: ["image/*"],
    imageSizes: [
      { name: "thumbnail", width: 480 },
      { name: "card", width: 900 },
      { name: "hero", width: 1800 },
    ],
  },
  fields: [
    { name: "alt", type: "text", localized: true, label: "替代文字" },
    { name: "credit", type: "text", label: "版权 / 来源" },
    {
      name: "watermarked",
      type: "checkbox",
      label: "已加水印",
      defaultValue: false,
    },
  ],
};
