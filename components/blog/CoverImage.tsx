import { Image } from "next-sanity/image";
import type { SanityImage } from "@/sanity/lib/articles";

/** Main image of an article, cropped to fill its box (the box sets the shape). */
export function CoverImage({ image, sizes, priority }: { image?: SanityImage; sizes: string; priority?: boolean }) {
  if (!image?.asset) return null;
  return (
    <Image
      src={image as Parameters<typeof Image>[0]["src"]}
      fill
      sizes={sizes}
      priority={priority}
      alt={image.decorative ? "" : (image.alt ?? "")}
      style={{ objectFit: "cover" }}
    />
  );
}
