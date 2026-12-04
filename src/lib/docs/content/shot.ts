import type { Block } from "../types";
import { docImageUrl } from "../media";

// A screenshot from public/docs/<name>.png (shown in the website guide and the PDF).
export const shot = (name: string, caption: string): Block => ({
  t: "image",
  src: docImageUrl(name),
  alt: caption,
  caption,
});
