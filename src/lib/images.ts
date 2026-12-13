export type ImageSize =
  | "square_hd"
  | "square"
  | "portrait_4_3"
  | "portrait_16_9"
  | "landscape_4_3"
  | "landscape_16_9";

const IMAGE_ENDPOINT = "https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image";

/** Builds a stable, prompt-derived image URL for editorial imagery. */
export function imageUrl(prompt: string, size: ImageSize = "landscape_4_3") {
  return `${IMAGE_ENDPOINT}?prompt=${encodeURIComponent(prompt)}&image_size=${size}`;
}

export function artworkImage(prompt: string) {
  return imageUrl(prompt, "portrait_4_3");
}

export function portraitImage(prompt: string) {
  return imageUrl(prompt, "portrait_4_3");
}

export function panoramaImage(prompt: string) {
  return imageUrl(prompt, "landscape_16_9");
}
