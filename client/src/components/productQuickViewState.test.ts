import { describe, expect, it } from "vitest";
import { products } from "../data/catalog";
import { getProductGalleryImages, nextGalleryImage } from "./productQuickViewState";

describe("product quick-view gallery", () => {
  it("uses the cover when the store only sent one photo", () => {
    const product = products.find((item) => item.slug === "marcel-olive-lounge-chair");
    expect(product).toBeTruthy();
    expect(getProductGalleryImages(product!)).toEqual([{ src: product!.image, alt: "Marcel Olive Lounge Chair photo 1" }]);
  });

  it("uses every Shopify photo for a product that has a set", () => {
    const product = products.find((item) => item.slug === "sahara-beige-sectional");
    const images = getProductGalleryImages(product!);
    expect(images.length).toBeGreaterThan(1);
    expect(images[0].src).toBe(product!.image);
  });

  it("uses all supplied product-specific gallery images", () => {
    const product = {
      ...products[0],
      slug: "gallery-fixture",
      images: [
        { src: "/sofa-front.webp", alt: "Front view of the sofa" },
        { src: "/sofa-side.webp", alt: "Side view of the sofa" },
        { src: "/sofa-detail.webp", alt: "Close-up of the sofa fabric" },
      ],
    };
    expect(getProductGalleryImages(product)).toEqual(product.images);
  });

  it("wraps image navigation in both directions", () => {
    expect(nextGalleryImage(2, 3, 1)).toBe(0);
    expect(nextGalleryImage(0, 3, -1)).toBe(2);
    expect(nextGalleryImage(0, 1, 1)).toBe(0);
    expect(nextGalleryImage(0, 0, -1)).toBe(0);
  });
});
