export type SalesChannel = "direct" | "affiliate";

export type ProductImage = {
  src: string;
  alt: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  room: string;
  price: number;
  channel: SalesChannel;
  image: string;
  imageAlt: string;
  images?: ProductImage[];
  label: string;
  summary: string;
  description: string;
  dimensions: string;
  materials: string;
  care: string;
  delivery: string;
  returns: string;
  warranty: string;
  color: string;
  tags: string[];
  sample: boolean;
  shopifyHandle?: string;
  supplier?: string;
};

export const storeOrigin = "https://casagrata.space";
export const storeEmail = "mrjamilyakasai@gmail.com";

export const shopifyListings: Record<string, { handle: string; supplier: string }> = {
  "cream-boucle-curved-sofa": { handle: "modern-minimalist-curved-block-sofa-with-wood-accents-cream-boucle", supplier: "House of Zazla" },
  "marcel-olive-lounge-chair": { handle: "marcel-36-bubble-modular-modern-lounge-arm-chair-olive-green-performance-velvet", supplier: "RonaldLife" },
  "winnie-round-coffee-table": { handle: "winnie-round-coffee-table-walnut", supplier: "Unique Piece Furniture" },
  "round-walnut-coffee-table": { handle: "round-coffee-table-with-solid-wood-frame-and-wooden-top-walnut", supplier: "DirectDeals" },
  "cream-ceramic-table-lamp": { handle: "contemporary-lighting-table-lamp-ceramic-resin-cream", supplier: "Unique Piece Furniture" },
  "hercules-artemis-sofa-set": { handle: "flash-furniture-hercules-artemis-zb-8921-set-blk-gg-3-piece-sofa-set", supplier: "USA Restaurant Suppliers" },
  "isabella-walnut-dining-set": { handle: "isabella-mid-century-walnut-dining-table-and-chairs", supplier: "Crafters and Weavers" },
  "actu-midcentury-dining-set": { handle: "actu-59-solid-wood-mid-century-modern-dining-table-set-for-small-spaces-seats-4-6", supplier: "ACTU" },
  "linen-wingback-bed": { handle: "linen-upholstered-platform-twin-queen-bed-frame-with-wingback-headboard", supplier: "DirectDeals" },
  "wilton-four-poster-bed": { handle: "wilton-4-poster-bed", supplier: "oomph" },
  "newport-rectangle-mirror": { handle: "newport-rectangle-mirror", supplier: "oomph" },
  "sahara-beige-sectional": { handle: "sahara-sectional-sofa-with-3-pillows-beige-boucle", supplier: "Unique Piece Furniture" },
  "geneva-sand-sectional": { handle: "geneva-boucle-upholstered-sectional-chaise-sofa-sand", supplier: "Unique Piece Furniture" },
  "white-boucle-curved-sectional": { handle: "white-boucle-curved-sectional-sofa-modular-living-room", supplier: "ShipItFurniture" },
  "aura-l-sectional": { handle: "aura-126-in-5-piece-l-shaped-boucle-modular-sectional-sofa", supplier: "House of Zazla" },
  "mission-walnut-bookcase": { handle: "mission-double-door-bookcase-with-side-shelves-walnut-w1", supplier: "Crafters and Weavers" },
  "brass-marble-floor-lamp": { handle: "brass-marble-floor-lamp", supplier: "Decorbites" },
  "brass-glass-ball-floor-lamp": { handle: "brass-glass-ball-floor-lamp", supplier: "Decorbites" },
  "brass-arc-floor-lamp": { handle: "lighting-65h-floor-lamp-brass-metal-ivory-cream-shade-contemporary", supplier: "Gallery La La" },
  "bastille-linen-oak-chaise": { handle: "bastille-natural-linen-oak-chaise-lounge", supplier: "Che Bella Casa" },
  "bastille-linen-chaise": { handle: "bastille-natural-linen-chaise-lounge", supplier: "Che Bella Casa" },
  "montaquila-oak-chaise": { handle: "chaise-lounge-montaquila-oak", supplier: "Enrico Bartolini" },
  "vintage-oushak-runner": { handle: "2-5x5-vintage-distressed-oushak-rug-runner", supplier: "Old New House" },
  "grey-ivory-wool-rug": { handle: "9-ft-x-12-ft-hand-woven-wool-blend-grey-beige-ivory-persian-style-area-rug", supplier: "HomePacific" },
  "williford-wool-rug": { handle: "williford-wool-area-rug", supplier: "Hauteloom" },
  "kailani-oak-table-set": { handle: "kailani-3-piece-coastal-coffee-and-end-table-set-beige-oak", supplier: "Unique Piece Furniture" },
  "maison-round-linen-ottoman": { handle: "maison-tufted-round-oak-linen-ottoman", supplier: "Che Bella Casa" },
  "maison-grey-linen-ottoman": { handle: "maison-tufted-grey-linen-ottoman", supplier: "Che Bella Casa" },
  "darius-beige-boucle-chair": { handle: "darius-boucle-accent-chair-with-1-toss-pillow-beige", supplier: "Unique Piece Furniture" },
  "mission-walnut-coffee-table": { handle: "mission-crofter-style-6-drawer-coffee-table-walnut", supplier: "Crafters and Weavers" },
  "ansel-boucle-chair": { handle: "modway-ansel-boucle-fabric-accent-chair", supplier: "House of Zazla" },
  "ivory-boucle-accent-chair": { handle: "ivory-boucle-upholstered-accent-chair-removable-cushion", supplier: "ShipItFurniture" },
  "marble-mushroom-side-table": { handle: "natural-white-marble-mushroom-sculptural-design-side-end-table-21-inches-15-deep", supplier: "GobekUSA" },
  "mission-oak-sideboard": { handle: "micheals-cherry-craftsman-mission-solid-oak-sideboard-65", supplier: "Crafters and Weavers" },
  "radnor-credenza": { handle: "radnor-office-credenza-sideboard-cabinet", supplier: "Arc Grove" },
  "turner-walnut-sideboard": { handle: "mission-turner-sideboard-with-3-drawers-and-2-doors-walnut-aw-58", supplier: "Crafters and Weavers" },
  "ridgewell-credenza": { handle: "ridgewell-office-credenza-cabinet-sideboard", supplier: "Arc Grove" },
  "slot-table-lamp": { handle: "slot-table-lamp", supplier: "Misewell" },
  "astoria-marble-side-table": { handle: "astoria-round-genuine-marble-side-end-table-white", supplier: "Unique Piece Furniture" },
};

export const supplierName = (product: Product) => product.supplier || shopifyListings[product.slug]?.supplier || "Partner studio";
export const shopifyHandle = (product: Product) => product.shopifyHandle ?? shopifyListings[product.slug]?.handle ?? null;
export const productByShopifyHandle = (handle: string, source: Product[] = products) => source.find((product) => shopifyHandle(product) === handle);
export const unmappedProductSlugs = () => products.filter((product) => !shopifyHandle(product)).map((product) => product.slug);
export const shopifyProductUrl = (product: Product) => `${storeOrigin}/products/${shopifyHandle(product) ?? ""}`;

// Off-brand commercial/office or duplicate Shopify listings hidden from the public edit by default
// (can be toggled back on from the Admin Command Center).
export const defaultHiddenShopifyHandles: string[] = [
  "flash-furniture-hercules-artemis-zb-8921-set-blk-gg-3-piece-sofa-set",
  "radnor-office-credenza-sideboard-cabinet",
  "ridgewell-office-credenza-cabinet-sideboard",
  "newport-rectangle-mirror",
  "chaise-lounge-montaquila-oak",
  "bastille-natural-linen-chaise-lounge",
];

export const visibleCuratedProducts = (hiddenHandles: Iterable<string> = defaultHiddenShopifyHandles) => {
  const hidden = new Set(hiddenHandles);
  return products.filter((product) => {
    const h = shopifyHandle(product);
    return !h || !hidden.has(h);
  });
};

const collective = {
  delivery: "Ships directly from the maker or partner studio; method confirmed at checkout.",
  returns: "Maker return terms apply and are confirmed at checkout before payment.",
  warranty: "Covered under the maker's standard warranty where applicable.",
  care: "Follow the maker's care instructions included with your piece.",
};

const img = (src: string, alt: string): ProductImage => ({ src, alt });

export const products: Product[] = [
  {
    id: "p01", slug: "cream-boucle-curved-sofa", name: "Curved Block Sofa in Cream Boucle", category: "Sofas", room: "Living room", price: 627.95, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/13aa0ef829e52a06dc702a992f5d1687.jpg?v=1796370034",
    imageAlt: "Cream boucle curved three-seat sofa with wood accents",
    images: [
      img("https://cdn.shopify.com/s/files/1/0857/9330/8931/files/13aa0ef829e52a06dc702a992f5d1687.jpg?v=1796370034", "Cream boucle curved sofa"),
      img("https://cdn.shopify.com/s/files/1/0857/9330/8931/files/3fe1ae3fcfc7f688506554b039789fb4.jpg?v=1796370033", "Side view of the cream boucle sofa"),
      img("https://cdn.shopify.com/s/files/1/0857/9330/8931/files/78f05e30c27adbe6c84cc99c5154505e.jpg?v=1796370033", "Detail of the cream boucle sofa"),
    ],
    label: "Living room", summary: "A curved three-seat sofa in cream boucle.", description: "House of Zazla curved block sofa with cream boucle upholstery, wood accents, and a three-seat silhouette",
    dimensions: "87.4 W × 30.5 D × 27.25 H in", materials: "Cream boucle upholstery, solid wood accents", ...collective, color: "Cream", tags: ["Living room", "Sofas", "House of Zazla", "Modern organic"], sample: false,
  },
  {
    id: "p02", slug: "marcel-olive-lounge-chair", name: "Marcel Olive Lounge Chair", category: "Accent chairs", room: "Living room", price: 791.2, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/79282c344dc5c25e7abaff99c84aabc7.jpg?v=1796387167",
    imageAlt: "Olive green modern lounge armchair",
    label: "Living room", summary: "An olive performance-velvet lounge chair.", description: "RonaldLife Marcel lounge chair in olive green performance velvet, with a low seat and modular back.",
    dimensions: "36 in lounge chair · 15 in seat height", materials: "Olive performance velvet, eucalyptus frame, rubberwood feet", ...collective, color: "Olive", tags: ["Living room", "Accent chairs", "RonaldLife", "Modern organic"], sample: false,
  },
  {
    id: "p03", slug: "winnie-round-coffee-table", name: "Winnie Round Coffee Table", category: "Coffee tables", room: "Living room", price: 848.98, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/6d6a5496-7221-4989-8bd3-afb0adaf9260.jpg?v=1796387165",
    imageAlt: "Round walnut acacia coffee table",
    images: [
      img("https://cdn.shopify.com/s/files/1/0857/9330/8931/files/6d6a5496-7221-4989-8bd3-afb0adaf9260.jpg?v=1796387165", "Winnie round walnut coffee table"),
      img("https://cdn.shopify.com/s/files/1/0857/9330/8931/files/20947e47-26a4-4596-a715-7b3c3a3c5b80.jpg?v=1796387165", "Top of the Winnie coffee table"),
    ],
    label: "Living room", summary: "A round walnut coffee table in solid acacia.", description: "Unique Piece Furniture Winnie round coffee table, solid acacia with a walnut stain and pedestal base.",
    dimensions: "30 diameter × 16.2 H in", materials: "Solid acacia, walnut stain", ...collective, color: "Walnut", tags: ["Living room", "Coffee tables", "Unique Piece Furniture", "Modern organic"], sample: false,
  },
  {
    id: "p04", slug: "round-walnut-coffee-table", name: "Round Walnut Coffee Table", category: "Coffee tables", room: "Living room", price: 224.99, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/round_coffee_table_with_solid_wood_frame_walnut-1.jpg?v=1796387163",
    imageAlt: "Round walnut coffee table with a solid wood frame",
    label: "Living room", summary: "A smaller round walnut table.", description: "DirectDeals round coffee table with a solid wood frame and walnut finish.",
    dimensions: "32 diameter", materials: "Solid wood, walnut finish", ...collective, color: "Walnut", tags: ["Living room", "Coffee tables", "DirectDeals"], sample: false,
  },
  {
    id: "p05", slug: "cream-ceramic-table-lamp", name: "Cream Ceramic Table Lamp", category: "Lighting", room: "Living room", price: 278.98, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/57a06059-79e6-426b-9ccb-dd2a40c0191f.jpg?v=1796387163",
    imageAlt: "Cream ceramic table lamp with a fabric shade",
    images: [
      img("https://cdn.shopify.com/s/files/1/0857/9330/8931/files/57a06059-79e6-426b-9ccb-dd2a40c0191f.jpg?v=1796387163", "Cream ceramic table lamp"),
      img("https://cdn.shopify.com/s/files/1/0857/9330/8931/files/2a51c4ab-d157-41cf-9308-58914e650b8c.jpg?v=1796387163", "Detail of the cream ceramic lamp"),
    ],
    label: "Objects & light", summary: "A cream ceramic lamp with a fabric shade.", description: "Unique Piece Furniture table lamp with a textured cream ceramic body, acrylic base, and beige fabric drum shade.",
    dimensions: "17 W × 17 D × 31 H in", materials: "Ceramic, acrylic, fabric shade", ...collective, color: "Cream", tags: ["Lighting", "Living room", "Unique Piece Furniture", "Modern organic", "Objects"], sample: false,
  },
  {
    id: "p06", slug: "hercules-artemis-sofa-set", name: "Hercules Artemis Sofa Set", category: "Sofas", room: "Living room", price: 3096.76, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/5cf36b171335521b9d902047195a6e338d175ff554554b3cf53353f3467bae1a.webp?v=1796354699",
    imageAlt: "Black three-piece sofa set with walnut legs",
    label: "Living room", summary: "A black three-piece reception set.", description: "USA Restaurant Suppliers Hercules Artemis three-piece set in black upholstery with walnut legs",
    dimensions: "3-piece set", materials: "Black LeatherSoft upholstery, walnut wood legs", ...collective, color: "Black", tags: ["Living room", "Sofas", "USA Restaurant Suppliers"], sample: false,
  },
  {
    id: "p07", slug: "isabella-walnut-dining-set", name: "Isabella Walnut Dining Set", category: "Dining tables", room: "Dining room", price: 3985, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/6a.jpg?v=1796387163",
    imageAlt: "Mid-century walnut dining table with chairs",
    images: [
      img("https://cdn.shopify.com/s/files/1/0857/9330/8931/files/6a.jpg?v=1796387163", "Isabella walnut dining set"),
      img("https://cdn.shopify.com/s/files/1/0857/9330/8931/files/IMG_2215.jpg?v=1796387162", "Isabella dining chairs"),
    ],
    label: "Dining room", summary: "A solid American walnut dining table and chairs.", description: "Crafters and Weavers Isabella mid-century dining set in solid American walnut, with leather-seat chairs.",
    dimensions: "Table 71 W × 35.5 D × 29.75 H in · chairs 19.75 W × 19 D × 30.5 H in", materials: "Solid American walnut, leather seating", ...collective, color: "Walnut", tags: ["Dining room", "Dining tables", "Crafters and Weavers", "Modern organic"], sample: false,
  },
  {
    id: "p08", slug: "actu-midcentury-dining-set", name: "ACTU Mid-Century Dining Set", category: "Dining tables", room: "Dining room", price: 179.99, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/ACTU_Dinning-Table-Set_AU-FDS7F801-B1_07_yp1xqc.jpg?v=1796387160",
    imageAlt: "Walnut mid-century dining table with beige chairs",
    label: "Dining room", summary: "A 59-inch walnut dining set for smaller rooms.", description: "ACTU solid rubberwood dining table in a walnut finish, with beige upholstered chairs. The listed price is the lowest variant across available options.",
    dimensions: "59.1 W × 35.4 D × 29.9 H in", materials: "Solid rubberwood, beige fabric upholstery", ...collective, warranty: "2-year limited warranty, per the supplier listing.", color: "Walnut", tags: ["Dining room", "Dining tables", "ACTU"], sample: false,
  },
  {
    id: "p09", slug: "linen-wingback-bed", name: "Linen Wingback Bed", category: "Beds", room: "Bedroom", price: 205.99, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/Linen_Upholstered_Platform_Twin_Queen_Bed_Frame_with_Wingback_Headboard_Queen_Size-1.jpg?v=1796387160",
    imageAlt: "Linen upholstered platform bed with a wingback headboard",
    images: [
      img("https://cdn.shopify.com/s/files/1/0857/9330/8931/files/Linen_Upholstered_Platform_Twin_Queen_Bed_Frame_with_Wingback_Headboard_Queen_Size-1.jpg?v=1796387160", "Linen wingback platform bed"),
      img("https://cdn.shopify.com/s/files/1/0857/9330/8931/files/Linen_Upholstered_Platform_Twin_Queen_Bed_Frame_with_Wingback_Headboard_Queen_Size-2.jpg?v=1796387159", "Side view of the linen bed"),
    ],
    label: "Bedroom", summary: "A linen platform bed with a wingback headboard.", description: "DirectDeals linen-upholstered platform bed offered in twin and queen, with a wingback headboard.",
    dimensions: "Twin and queen sizes", materials: "Linen upholstery, plywood slats, solid wood legs", ...collective, color: "Linen", tags: ["Bedroom", "Beds", "DirectDeals", "Modern organic"], sample: false,
  },
  {
    id: "p10", slug: "wilton-four-poster-bed", name: "Wilton Four-Poster Bed", category: "Beds", room: "Bedroom", price: 5250, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/Bed_0007_wilton.png?v=1796369134",
    imageAlt: "Wilton four-poster wood bed",
    label: "Bedroom", summary: "A turned-wood four-poster bed.", description: "oomph Wilton four-poster bed with hand-turned tropical wood posts. Available in twin, queen, and king. The listed price is the lowest variant.",
    dimensions: "Queen 66 W × 87.75 D × 54 H in", materials: "Turned wood", ...collective, color: "Wood", tags: ["Bedroom", "Beds", "oomph"], sample: false,
  },
  {
    id: "p11", slug: "newport-rectangle-mirror", name: "Newport Rectangle Mirror", category: "Wall décor", room: "Bedroom", price: 2750, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/NEWPORT_MIRROR_RECT_Knockout_Orange.png?v=1796361790",
    imageAlt: "Rectangular carved wood mirror",
    label: "Objects & light", summary: "A carved rectangular mirror.", description: "oomph Newport rectangular mirror with carved fretwork. Made in the U.S.",
    dimensions: "36 W × 3 D × 48 H in", materials: "Carved wood, mirror", ...collective, color: "Orange", tags: ["Bedroom", "Wall décor", "oomph", "Objects"], sample: false,
  },
  {
    id: "p12", slug: "sahara-beige-sectional", name: "Sahara Sectional in Beige Boucle", category: "Sofas", room: "Living room", price: 3958.98, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/1ab6f664-4ab2-48ae-8e36-558a8a62e5a0.jpg?v=1796391369",
    imageAlt: "Beige boucle sectional sofa with three pillows",
    label: "Living room", summary: "A beige boucle sectional with three pillows.", description: "Unique Piece Furniture Sahara sectional in soft beige boucle, with a curved silhouette and three pillows.",
    dimensions: "118 W × 37 D × 29 H in", materials: "Beige boucle upholstery", ...collective, color: "Beige", tags: ["Living room", "Sofas", "Unique Piece Furniture", "Modern organic"], sample: false,
  },
  {
    id: "p13", slug: "geneva-sand-sectional", name: "Geneva Sand Boucle Sectional", category: "Sofas", room: "Living room", price: 1928.98, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/67958b0e-c08b-4578-9f7e-82807c1d8d85.jpg?v=1796391370",
    imageAlt: "Sand boucle sectional with a chaise",
    label: "Living room", summary: "A sand boucle sectional with a chaise.", description: "Unique Piece Furniture Geneva sectional in textured sand boucle, with a left chaise and an ash-brown wood base.",
    dimensions: "104 L × 66.5 W × 36.5 H in", materials: "Sand boucle, engineered wood, solid wood base", ...collective, color: "Sand", tags: ["Living room", "Sofas", "Unique Piece Furniture", "Modern organic"], sample: false,
  },
  {
    id: "p14", slug: "white-boucle-curved-sectional", name: "White Boucle Curved Sectional", category: "Sofas", room: "Living room", price: 2798.99, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/c1ca49151e987f9ef0eb3ba10fba7a47.jpg?v=1796391371",
    imageAlt: "White boucle curved two-piece sectional",
    label: "Living room", summary: "A curved white boucle sectional.", description: "ShipItFurniture two-piece curved sectional in white boucle, with a larch frame and two throw pillows.",
    dimensions: "114 W × 60 D × 26.8 H in", materials: "White boucle, larch wood, pocket springs", ...collective, color: "White", tags: ["Living room", "Sofas", "ShipItFurniture"], sample: false,
  },
  {
    id: "p15", slug: "aura-l-sectional", name: "Aura L-Shaped Boucle Sectional", category: "Sofas", room: "Living room", price: 1696.95, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/6fbfd7647f01744b4115eea9ace7c265.jpg?v=1796391372",
    imageAlt: "L-shaped boucle modular sectional",
    label: "Living room", summary: "A five-piece L-shaped boucle sectional.", description: "House of Zazla Aura modular sectional in boucle, arranged as a 126-inch L with an ottoman. The listing does not name a specific color.",
    dimensions: "126 W × 56 D × 29.5 H in", materials: "Boucle upholstery, wood frame", ...collective, color: "Neutral", tags: ["Living room", "Sofas", "House of Zazla"], sample: false,
  },
  {
    id: "p16", slug: "mission-walnut-bookcase", name: "Mission Walnut Bookcase", category: "Storage", room: "Living room", price: 1479.96, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/48_1cd87e9b-fba0-4d8f-9d3c-72c8a7ea05bc.jpg?v=1796391373",
    imageAlt: "Walnut mission bookcase with glass doors and side shelves",
    label: "Living room", summary: "A walnut bookcase with glass doors.", description: "Crafters and Weavers mission bookcase in solid white oak with a walnut stain, glass doors, and open side shelves.",
    dimensions: "51 W × 12 D × 48 H in", materials: "Solid white oak, walnut stain, glass", ...collective, color: "Walnut", tags: ["Living room", "Storage", "Crafters and Weavers"], sample: false,
  },
  {
    id: "p17", slug: "brass-marble-floor-lamp", name: "Brass Marble Floor Lamp", category: "Lighting", room: "Living room", price: 390.59, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/minimalist-brass-led-floor-lamp-with-marble-base-living-room-light-909.webp?v=1796391376",
    imageAlt: "Brass floor lamp with a marble base",
    label: "Objects & light", summary: "A brass floor lamp on a marble base.", description: "Decorbites brass LED floor lamp with a marble base. The listed price is the lowest variant across available options.",
    dimensions: "See the listing for the exact height", materials: "Brass, marble, LED", ...collective, color: "Brass", tags: ["Living room", "Lighting", "Decorbites", "Objects"], sample: false,
  },
  {
    id: "p18", slug: "brass-glass-ball-floor-lamp", name: "Brass Glass Ball Floor Lamp", category: "Lighting", room: "Living room", price: 473.88, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/modern-brass-glass-ball-floor-lamp-for-bedroom-and-study-sleek-813.webp?v=1796391377",
    imageAlt: "Brass floor lamp with a glass ball",
    label: "Objects & light", summary: "A brass floor lamp with a glass globe.", description: "Decorbites standing lamp in brass with a glass ball shade.",
    dimensions: "See the listing for the exact height", materials: "Brass, glass", ...collective, color: "Brass", tags: ["Living room", "Lighting", "Decorbites", "Objects"], sample: false,
  },
  {
    id: "p19", slug: "brass-arc-floor-lamp", name: "Brass Arc Floor Lamp", category: "Lighting", room: "Living room", price: 272, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/5dc2661b7ea24171905853d4a63a072e.jpg?v=1796391382",
    imageAlt: "Brass arc floor lamp with an ivory shade",
    label: "Objects & light", summary: "A brass arc lamp with an ivory shade.", description: "Gallery La La 65-inch arc floor lamp in brass metal with an ivory drum shade. Bulb not included.",
    dimensions: "26.25 L × 16 D × 65 H in", materials: "Brass metal, ivory fabric shade", ...collective, color: "Brass", tags: ["Living room", "Lighting", "Gallery La La", "Objects"], sample: false,
  },
  {
    id: "p20", slug: "bastille-linen-oak-chaise", name: "Bastille Linen and Oak Chaise", category: "Chaises", room: "Living room", price: 2950, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/FC080-20E255A003NRAngleResize.jpg?v=1796391391",
    imageAlt: "Natural linen chaise on an oak frame",
    label: "Living room", summary: "A linen chaise on a natural oak frame.", description: "Che Bella Casa Bastille chaise in natural linen with a natural oak frame and a feather-and-fiber seat.",
    dimensions: "55 W × 28 D × 38 H in", materials: "Natural linen, natural oak, feather and fiber", ...collective, color: "Linen", tags: ["Living room", "Chaises", "Che Bella Casa", "Modern organic"], sample: false,
  },
  {
    id: "p21", slug: "bastille-linen-chaise", name: "Bastille Linen Chaise", category: "Chaises", room: "Living room", price: 3250, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/fc080-20_e255_a003.jpg?v=1796391392",
    imageAlt: "Natural linen chaise lounge",
    label: "Living room", summary: "A natural linen chaise with an oak frame.", description: "Che Bella Casa Bastille chaise in natural linen over a natural oak frame, filled with feather and fiber.",
    dimensions: "55 W × 28 D × 38 H in", materials: "Natural linen, natural oak, feather and fiber", ...collective, color: "Linen", tags: ["Living room", "Chaises", "Che Bella Casa", "Modern organic"], sample: false,
  },
  {
    id: "p22", slug: "montaquila-oak-chaise", name: "Montaquila Oak Chaise", category: "Chaises", room: "Living room", price: 2799, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/original-31.jpg?v=1796391393",
    imageAlt: "Oak chaise lounge with a honey finish",
    label: "Living room", summary: "An oak chaise with turned maple legs.", description: "Enrico Bartolini Montaquila chaise with hand-turned American maple legs in a honey finish. The fabric in the photograph is no longer available; the piece is ordered in a current fabric.",
    dimensions: "60 L × 25 W × 36 H in", materials: "Molded plywood, urethane foam, solid American maple", ...collective, color: "Oak", tags: ["Living room", "Chaises", "Enrico Bartolini"], sample: false,
  },
  {
    id: "p23", slug: "vintage-oushak-runner", name: "Vintage Oushak Runner", category: "Rugs", room: "Living room", price: 920, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/12568-vintage-distressed-oushak-rug-runner-2-5x5-00_5788c1c7-a66c-4ed4-9b1e-b4d5ee023172.jpg?v=1796391416",
    imageAlt: "Vintage distressed Oushak rug runner",
    label: "Living room", summary: "A 1960s Turkish Oushak runner.", description: "Old New House hand-knotted Turkish Oushak runner, circa the 1960s, with a worn medallion and a floral border.",
    dimensions: "2 ft 5 in × 5 ft", materials: "Hand-knotted wool", ...collective, color: "Ivory", tags: ["Living room", "Rugs", "Old New House"], sample: false,
  },
  {
    id: "p24", slug: "grey-ivory-wool-rug", name: "Grey, Beige, and Ivory Wool Rug", category: "Rugs", room: "Living room", price: 790.22, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/NBTWPAR3495162837-2_685c8518-008c-4aff-9dd1-98ff277fc43b.jpg?v=1796391421",
    imageAlt: "Grey beige and ivory hand-woven area rug",
    label: "Living room", summary: "A 9 by 12 hand-woven wool rug.", description: "HomePacific hand-woven area rug in grey, beige, and ivory, with a Persian-style field. Handmade dimensions can vary slightly.",
    dimensions: "9 × 12 ft", materials: "65% wool, 35% polyester", ...collective, color: "Grey", tags: ["Living room", "Rugs", "HomePacific"], sample: false,
  },
  {
    id: "p25", slug: "williford-wool-rug", name: "Williford Wool Rug", category: "Rugs", room: "Living room", price: 198, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/Williford-Wool-Area-Rug-theclassymamabear-1.jpg?v=1796391424",
    imageAlt: "Cream and black wool area rug",
    label: "Living room", summary: "A hand-woven wool rug in cream and black.", description: "Hauteloom Williford rug, hand woven in India with a wool face. The listed price is the lowest size across available options.",
    dimensions: "Size varies by variant", materials: "100% wool face, cotton warp", ...collective, color: "Cream", tags: ["Living room", "Rugs", "Hauteloom"], sample: false,
  },
  {
    id: "p26", slug: "kailani-oak-table-set", name: "Kailani Beige Oak Table Set", category: "Coffee tables", room: "Living room", price: 1308.98, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/af718447-81cd-4674-926b-0ecf64045cf7.jpg?v=1796391559",
    imageAlt: "Beige oak coffee table with two end tables",
    label: "Living room", summary: "A beige oak coffee table and two end tables.", description: "Unique Piece Furniture Kailani three-piece set: a cocktail table and two end tables in a beige oak finish.",
    dimensions: "Cocktail table 55 L × 27 W × 16.25 H in", materials: "Solid poplar, engineered wood, oak veneer", ...collective, color: "Oak", tags: ["Living room", "Coffee tables", "Unique Piece Furniture"], sample: false,
  },
  {
    id: "p27", slug: "maison-round-linen-ottoman", name: "Maison Round Oak Linen Ottoman", category: "Ottomans", room: "Living room", price: 1295, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/cf056-2_e272_a048.jpg?v=1796391561",
    imageAlt: "Round tufted oak and linen ottoman",
    label: "Living room", summary: "A round tufted ottoman in oak and linen.", description: "Che Bella Casa Maison round ottoman with a tufted linen top and an oak frame.",
    dimensions: "40 W × 40 D × 17 H in", materials: "Oak, linen", ...collective, color: "Linen", tags: ["Living room", "Ottomans", "Che Bella Casa", "Modern organic"], sample: false,
  },
  {
    id: "p28", slug: "maison-grey-linen-ottoman", name: "Maison Grey Linen Ottoman", category: "Ottomans", room: "Living room", price: 1250, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/cf064-6_e272_a048_3.jpg?v=1796391564",
    imageAlt: "Rectangular grey linen tufted ottoman",
    label: "Living room", summary: "A grey linen ottoman on limed oak.", description: "Che Bella Casa Maison rectangular ottoman in grey linen with a limed grey oak base.",
    dimensions: "50 W × 28 D × 17 H in", materials: "Grey linen, limed oak", ...collective, color: "Grey", tags: ["Living room", "Ottomans", "Che Bella Casa"], sample: false,
  },
  {
    id: "p29", slug: "darius-beige-boucle-chair", name: "Darius Beige Boucle Chair", category: "Accent chairs", room: "Living room", price: 1108.98, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/4fc539a2-9c40-424e-84a4-66868e9928c0.jpg?v=1796391568",
    imageAlt: "Beige boucle accent chair with a toss pillow",
    label: "Living room", summary: "A beige boucle chair with one pillow.", description: "Unique Piece Furniture Darius accent chair in beige boucle, with a pocket-coil seat and a toss pillow.",
    dimensions: "43 W × 35 D × 29 H in", materials: "Boucle, wood frame, pocket coil", ...collective, color: "Beige", tags: ["Living room", "Accent chairs", "Unique Piece Furniture", "Modern organic"], sample: false,
  },
  {
    id: "p30", slug: "mission-walnut-coffee-table", name: "Mission Walnut Coffee Table", category: "Coffee tables", room: "Living room", price: 1055.6, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/XQ_3_17954db2-7016-4feb-b5db-40c12d9cbfd1.png?v=1796391574",
    imageAlt: "Walnut mission coffee table with six drawers",
    label: "Living room", summary: "A walnut coffee table with six drawers.", description: "Crafters and Weavers mission coffee table in quarter-sawn oak with a walnut stain and six drawers.",
    dimensions: "56 W × 28 D × 18 H in", materials: "Quarter-sawn oak, walnut stain", ...collective, color: "Walnut", tags: ["Living room", "Coffee tables", "Crafters and Weavers"], sample: false,
  },
  {
    id: "p31", slug: "ansel-boucle-chair", name: "Ansel Boucle Accent Chair", category: "Accent chairs", room: "Living room", price: 559.95, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/EEI-7180-NPT_1_c3a86645-c233-4d36-8831-1f49e07e0e72.jpg?v=1796391574",
    imageAlt: "Boucle accent chair on a steel cantilever frame",
    label: "Living room", summary: "A boucle chair on a steel frame.", description: "House of Zazla Modway Ansel chair in boucle on a polished stainless cantilever frame. Offered in Newsprint or Charcoal.",
    dimensions: "32.3 L × 41.3 W × 33.5 H in", materials: "Boucle, polished stainless steel", ...collective, color: "Neutral", tags: ["Living room", "Accent chairs", "House of Zazla"], sample: false,
  },
  {
    id: "p32", slug: "ivory-boucle-accent-chair", name: "Ivory Boucle Accent Chair", category: "Accent chairs", room: "Living room", price: 419.99, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/1b55b92158eebb7adebd3b3cb4949166.jpg?v=1796391577",
    imageAlt: "Ivory boucle accent chair with a removable cushion",
    label: "Living room", summary: "An ivory boucle chair with a removable cushion.", description: "ShipItFurniture ivory boucle accent chair with a wraparound back and a removable seat cushion.",
    dimensions: "See the listing for the exact size", materials: "Ivory boucle, engineered wood, foam", ...collective, color: "Ivory", tags: ["Living room", "Accent chairs", "ShipItFurniture"], sample: false,
  },
  {
    id: "p33", slug: "marble-mushroom-side-table", name: "Marble Mushroom Side Table", category: "Side tables", room: "Living room", price: 1834.25, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/BM40x55ST_1.jpg?v=1796391683",
    imageAlt: "White marble side table with a mushroom silhouette",
    label: "Living room", summary: "A sculptural white marble side table.", description: "GobekUSA handcrafted side table in solid white marble, with a mushroom silhouette. Each piece varies in veining.",
    dimensions: "15 deep × 21 H in", materials: "Solid white marble", ...collective, color: "Marble", tags: ["Living room", "Side tables", "GobekUSA", "Modern organic"], sample: false,
  },
  {
    id: "p34", slug: "mission-oak-sideboard", name: "Mission Oak Sideboard", category: "Storage", room: "Living room", price: 1639.09, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/e079589a-fa9b-4b0f-a692-036123c893af.jpg?v=1796391685",
    imageAlt: "Solid oak mission sideboard with doors and drawers",
    label: "Living room", summary: "A 65-inch solid oak sideboard.", description: "Crafters and Weavers mission sideboard in quarter-sawn white oak, with three drawers and three doors. Offered in Michael's Cherry or walnut.",
    dimensions: "65 W × 18 D × 36 H in", materials: "Quarter-sawn white oak", ...collective, color: "Walnut", tags: ["Living room", "Storage", "Crafters and Weavers"], sample: false,
  },
  {
    id: "p35", slug: "radnor-credenza", name: "Radnor Credenza", category: "Storage", room: "Living room", price: 1630, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/steve-47-gray-credenza-shelving-unit-af-forest-mahogany-kn-wn-308-complete-set-47-2-x-15-6-x-31-5-oakwood-brown-slate-gray-shelving-units-kn-1143892541_wbg_lightened.webp?v=1796391687",
    imageAlt: "Credenza cabinet with open shelves and enclosed storage",
    label: "Living room", summary: "A credenza with open shelves and cabinets.", description: "Arc Grove Radnor credenza in a Macassar walnut laminate, with open shelves and enclosed cabinets. The supplier lists it as office storage.",
    dimensions: "See the listing for the exact size", materials: "Macassar walnut laminate", ...collective, color: "Walnut", tags: ["Living room", "Storage", "Arc Grove"], sample: false,
  },
  {
    id: "p36", slug: "turner-walnut-sideboard", name: "Turner Walnut Sideboard", category: "Storage", room: "Living room", price: 1611.51, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/85abec06-49f7-465a-8a86-2eaa012dbdde.jpg?v=1796391691",
    imageAlt: "Walnut mission sideboard with three drawers and two doors",
    label: "Living room", summary: "A walnut sideboard with a tall backboard.", description: "Crafters and Weavers Turner sideboard in quarter-sawn white oak with a walnut stain, three drawers, two doors, and an inlaid backboard.",
    dimensions: "58 W × 20 D × 46 H in", materials: "Quarter-sawn white oak, walnut stain", ...collective, color: "Walnut", tags: ["Living room", "Storage", "Crafters and Weavers"], sample: false,
  },
  {
    id: "p37", slug: "ridgewell-credenza", name: "Ridgewell Credenza", category: "Storage", room: "Living room", price: 1520, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/Space__3_--generated.webp?v=1796391693",
    imageAlt: "Low credenza cabinet with open compartments and doors",
    label: "Living room", summary: "A burl-walnut credenza with open and closed storage.", description: "Arc Grove Ridgewell credenza in a burl walnut laminate, with open compartments and three cabinet doors. The supplier lists it as office storage.",
    dimensions: "See the listing for the exact size", materials: "Burl walnut laminate", ...collective, color: "Walnut", tags: ["Living room", "Storage", "Arc Grove"], sample: false,
  },
  {
    id: "p38", slug: "slot-table-lamp", name: "Slot Table Lamp", category: "Lighting", room: "Living room", price: 850, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/whitesloton.jpg?v=1796391696",
    imageAlt: "White ceramic table lamp with three light slots",
    label: "Objects & light", summary: "A ceramic lamp with three openings of light.", description: "Misewell Slot lamp in slip-cast stoneware, made in Milwaukee. Three openings cast bands of light. Lead time is 1–3 weeks.",
    dimensions: "8 diameter × 9 H in", materials: "Stoneware, fabric cord", ...collective, color: "White", tags: ["Living room", "Lighting", "Misewell", "Objects"], sample: false,
  },
  {
    id: "p39", slug: "astoria-marble-side-table", name: "Astoria Marble Side Table", category: "Side tables", room: "Living room", price: 468.98, channel: "direct",
    image: "https://cdn.shopify.com/s/files/1/0857/9330/8931/files/792cea73-bb54-4529-af79-91172c9bb3ed.jpg?v=1796391699",
    imageAlt: "Round white marble side table on a fluted pedestal",
    label: "Living room", summary: "A round white marble side table.", description: "Unique Piece Furniture Astoria side table with a genuine white marble top and a fluted cylindrical pedestal.",
    dimensions: "22 diameter × 23.5 H in", materials: "Genuine white marble", ...collective, color: "Marble", tags: ["Living room", "Side tables", "Unique Piece Furniture"], sample: false,
  },
];

export type LookHotspot = {
  x: number;
  y: number;
  productSlug: string;
  note: string;
};

export type Look = {
  slug: string;
  number: string;
  title: string;
  room: string;
  mood: string;
  image: string;
  copy: string;
  architecturalNotes: string;
  productSlugs: string[];
  hotspots: LookHotspot[];
};

export const rooms = [
  { slug: "living-room", name: "Living room", count: "Room 01", image: "/catalog/living-room.jpg", description: "Sofas, lounge chairs, tables, lighting, and storage for the room you live in.", products: products.filter((product) => product.room === "Living room").map((product) => product.slug) },
  { slug: "dining-room", name: "Dining room", count: "Room 02", image: "/catalog/dining.jpg", description: "Solid walnut tables and upholstered seating for unhurried meals.", products: ["isabella-walnut-dining-set", "actu-midcentury-dining-set"] },
  { slug: "bedroom", name: "Bedroom", count: "Room 03", image: "/catalog/bedroom.jpg", description: "Linen and turned-wood beds paired with warm bedside lighting.", products: ["linen-wingback-bed", "wilton-four-poster-bed"] },
  { slug: "study", name: "Study", count: "Room 04", image: "", description: "A desk, a chair, and quiet storage for work at home.", products: [] },
  { slug: "entryway", name: "Entryway", count: "Room 05", image: "", description: "A console, a mirror, and a bench for the way in.", products: [] },
  { slug: "outdoor", name: "Outdoor", count: "Room 06", image: "", description: "Seating and tables for a porch, patio, or terrace.", products: [] },
];

export const looks: Look[] = [
  {
    slug: "the-grounded-living-room",
    number: "01",
    title: "The Grounded Living Room",
    room: "Living room",
    mood: "Limestone · Cream Bouclé · Solid Walnut · Olive Velvet",
    image: "/catalog/living-hero.jpg",
    copy: "Soft curved seating against rough-hewn stone, anchored by warm walnut and a quiet olive accent chair.",
    architecturalNotes: "Leave 18 inches between the curved sofa and the coffee table so the room breathes while keeping every surface within reach.",
    productSlugs: ["cream-boucle-curved-sofa", "marcel-olive-lounge-chair", "winnie-round-coffee-table", "grey-ivory-wool-rug"],
    hotspots: [
      { x: 67, y: 56, productSlug: "cream-boucle-curved-sofa", note: "Curved three-seat bouclé anchor" },
      { x: 22, y: 63, productSlug: "marcel-olive-lounge-chair", note: "Earthy olive velvet contrast" },
      { x: 55, y: 76, productSlug: "winnie-round-coffee-table", note: "Solid acacia in warm walnut" },
      { x: 42, y: 90, productSlug: "grey-ivory-wool-rug", note: "Hand-woven 9 × 12 wool foundation" },
    ],
  },
  {
    slug: "the-gathering-table",
    number: "02",
    title: "The Gathering Table",
    room: "Dining room",
    mood: "American Walnut · Oatmeal Linen · Stoneware Light",
    image: "/catalog/dining.jpg",
    copy: "Sculptural walnut joinery surrounded by tactile upholstered chairs for long dinners and quiet mornings.",
    architecturalNotes: "Allow at least 36 inches of clearance from the table edge to surrounding walls so chairs pull back effortlessly.",
    productSlugs: ["isabella-walnut-dining-set", "actu-midcentury-dining-set", "slot-table-lamp"],
    hotspots: [
      { x: 45, y: 62, productSlug: "isabella-walnut-dining-set", note: "71-inch solid American walnut set" },
      { x: 69, y: 74, productSlug: "actu-midcentury-dining-set", note: "59-inch walnut edit for smaller rooms" },
      { x: 48, y: 48, productSlug: "slot-table-lamp", note: "Slip-cast stoneware ambient accent" },
    ],
  },
  {
    slug: "a-slower-morning",
    number: "03",
    title: "A Slower Morning",
    room: "Bedroom",
    mood: "Natural Linen · Ceramic Glaze · Hand-Woven Wool",
    image: "/catalog/bedroom.jpg",
    copy: "An upholstered linen wingback frame softened by warm ceramic lamplight and hand-woven wool underfoot.",
    architecturalNotes: "Pair a low-glare fabric drum shade at mattress-shoulder height for softer evening reading light.",
    productSlugs: ["linen-wingback-bed", "cream-ceramic-table-lamp", "williford-wool-rug", "astoria-marble-side-table"],
    hotspots: [
      { x: 36, y: 63, productSlug: "linen-wingback-bed", note: "Tailored linen wingback bed" },
      { x: 82, y: 42, productSlug: "cream-ceramic-table-lamp", note: "Textured cream ceramic lamp" },
      { x: 78, y: 68, productSlug: "astoria-marble-side-table", note: "Sculptural bedside surface" },
      { x: 58, y: 91, productSlug: "williford-wool-rug", note: "100% wool hand-woven rug" },
    ],
  },
  {
    slug: "quiet-storage-and-light",
    number: "04",
    title: "Quiet Storage & Light",
    room: "Living room",
    mood: "Quarter-Sawn Oak · Warm Linen · Soft Bouclé",
    image: "/catalog/living-room.jpg",
    copy: "A grounded 65-inch sideboard paired with tactile ceramic lighting and an inviting bouclé reading corner.",
    architecturalNotes: "Balance a long horizontal credenza with vertical height on one side—a ceramic lamp—and organic botanicals opposite.",
    productSlugs: ["mission-oak-sideboard", "cream-ceramic-table-lamp", "darius-beige-boucle-chair", "winnie-round-coffee-table"],
    hotspots: [
      { x: 56, y: 69, productSlug: "mission-oak-sideboard", note: "65-inch solid oak sideboard" },
      { x: 40, y: 40, productSlug: "cream-ceramic-table-lamp", note: "Warm linen-shaded table lamp" },
      { x: 10, y: 58, productSlug: "darius-beige-boucle-chair", note: "Deep bouclé lounge chair" },
      { x: 8, y: 78, productSlug: "winnie-round-coffee-table", note: "Rounded solid walnut table" },
    ],
  },
];

export const articles = [
  { slug: "narrow-living-room-layout", title: "A more generous layout for a narrow living room", category: "Room planning", read: "6 min read", image: "/catalog/living-hero.jpg", excerpt: "A measured approach to clear walkways, lighter sightlines, and furniture that earns its place.", sections: ["Begin with the route through the room. Measure the main path between doors and leave a clear passage before choosing furniture.", "Choose the largest piece for the wall that creates the calmest view from the entrance. A sofa with visible legs and a lower profile can feel less visually dense, but test dimensions and comfort in context.", "Use a rug to define the seating area, not to fill every inch. Map the footprint with painter’s tape before ordering, and confirm the rug size against the room and furniture measurements.", "Keep side tables and lighting useful but compact. A good layout balances negative space with practical surfaces and light at more than one height."] },
  { slug: "living-room-rug-size", title: "How to think about rug size in a living room", category: "Buying guide", read: "5 min read", image: "/catalog/living-room.jpg", excerpt: "Start with the seating footprint and traffic paths—not a single rule of thumb.", sections: ["Measure the seating group first. The rug should relate to the sofa and chairs, not simply to the empty center of the room.", "Use painter’s tape to mark the candidate dimensions on the floor. Live with the outline for a day and check doors, walkways, and chair movement.", "A larger rug can visually connect separate pieces, while a smaller rug can make a compact arrangement feel intentional. Always check the actual product dimensions, fiber, backing, and care details before buying."] },
  { slug: "coordinate-oak-and-walnut", title: "Mixing oak and walnut without matching everything", category: "Materials & finishes", read: "7 min read", image: "/catalog/materials.jpg", excerpt: "A practical way to balance undertones, scale, and repeated accents in a layered room.", sections: ["Start by noticing undertones in the natural light of your room. Bring finish samples together near the floor and next to upholstery rather than comparing them on a screen.", "Let one wood tone lead and use the other as a supporting accent. Repeating each tone at least once can make a mix feel deliberate.", "Vary silhouette and scale so the room does not read as a matching suite. Actual finish color can vary by material, batch, and lighting; confirm with physical samples when possible."] },
  { slug: "furniture-freight-delivery", title: "What to ask before a furniture freight delivery", category: "Delivery notes", read: "4 min read", image: "/catalog/dining.jpg", excerpt: "A short checklist for the service level, access, appointment, and damage process.", sections: ["Ask which service is included: curbside, threshold, room-of-choice, or white glove are different experiences. Confirm any appointment, liftgate, assembly, or debris-removal fee in writing.", "Measure the complete path from the delivery vehicle to the room, including elevators, turns, and door clearances. Ask whether the carrier will call or text before arrival.", "Before delivery, read the retailer’s inspection and damage-reporting instructions. The deadline and evidence requirements can vary by seller and carrier; this article is general guidance, not a policy for a specific order."] },
];

export const getProduct = (slug: string) => products.find((product) => product.slug === slug);
export const getRoom = (slug: string) => rooms.find((room) => room.slug === slug);
export const getLook = (slug: string) => looks.find((look) => look.slug === slug);
export const getArticle = (slug: string) => articles.find((article) => article.slug === slug);
export const money = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 }).format(value);
