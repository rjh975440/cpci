import type { CollectionConfig } from "payload";

import { anyone, authenticated, localizedText, slugField } from "./shared";
import { revalidateAfterChange, revalidateAfterDelete } from "./revalidate";

export const VirtualTours: CollectionConfig = {
  slug: "virtual-tours",
  labels: { singular: "线上展厅", plural: "线上展厅" },
  admin: {
    useAsTitle: "name",
    group: "内容",
    defaultColumns: ["name", "slug", "updatedAt"],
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
    localizedText("name", { required: true, label: "展厅名称" }),
    slugField(),
    { name: "cover", type: "upload", relationTo: "media", label: "封面图" },
    { name: "coverPrompt", type: "textarea", label: "封面生成描述" },
    {
      name: "scenes",
      type: "array",
      localized: true,
      label: "场景",
      labels: { singular: "场景", plural: "场景" },
      fields: [
        { name: "sceneId", type: "text", required: true, label: "场景标识", admin: { description: "例如 entrance、ink-room。" } },
        { name: "name", type: "text", required: true, label: "场景名称" },
        { name: "panorama", type: "upload", relationTo: "media", label: "360 全景图" },
        { name: "imagePrompt", type: "textarea", label: "全景生成描述" },
        {
          name: "hotspots",
          type: "array",
          label: "作品热点",
          labels: { singular: "热点", plural: "热点" },
          fields: [
            { name: "artwork", type: "relationship", relationTo: "artworks", required: true, label: "关联藏品" },
            { name: "yaw", type: "number", label: "水平角度", defaultValue: 0 },
            { name: "pitch", type: "number", label: "垂直角度", defaultValue: 0 },
          ],
        },
      ],
    },
  ],
};
