import type { Access, Field } from "payload";

export const anyone: Access = () => true;
export const authenticated: Access = ({ req }) => Boolean(req.user);

export const slugField = (): Field => ({
  name: "slug",
  type: "text",
  required: true,
  unique: true,
  index: true,
  admin: {
    position: "sidebar",
    description: "URL 片段，仅使用小写字母、数字与连字符，例如 mist-over-nanyang。发布后请勿修改。",
  },
});

export const statusField = (): Field => ({
  name: "status",
  type: "select",
  defaultValue: "published",
  options: [
    { label: "草稿", value: "draft" },
    { label: "已发布", value: "published" },
  ],
  admin: { position: "sidebar" },
});

export const localizedText = (
  name: string,
  overrides: Partial<Field> = {},
): Field =>
  ({
    name,
    type: "text",
    localized: true,
    ...overrides,
  }) as Field;

export const localizedTextarea = (
  name: string,
  overrides: Partial<Field> = {},
): Field =>
  ({
    name,
    type: "textarea",
    localized: true,
    ...overrides,
  }) as Field;
