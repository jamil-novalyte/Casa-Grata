import type { Product, ProductImage } from "@/data/catalog";
import { galleries } from "@/data/galleries";

export function getProductGalleryImages(product: Product): ProductImage[] {
  const suppliedImages = product.images?.filter((image) => image.src.trim().length > 0) ?? [];
  if (suppliedImages.length) return suppliedImages;
  const storedImages = galleries[product.slug]?.filter((image) => image.src.trim().length > 0) ?? [];
  if (storedImages.length) return storedImages;
  return [{ src: product.image, alt: product.imageAlt }];
}

export function nextGalleryImage(currentIndex: number, imageCount: number, direction: -1 | 1): number {
  if (imageCount <= 1) return 0;
  return (currentIndex + direction + imageCount) % imageCount;
}
