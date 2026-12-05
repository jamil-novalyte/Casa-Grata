# ToDo

## [x] Editorial homepage and room-led navigation
- Create a polished, responsive editorial homepage with curated collections, featured room edits, and clear shopping navigation.
- Let customers browse by room, style, and product category, beginning with a curated living-room collection.

## [x] Searchable product discovery
- Provide searchable and filterable product listings with useful sorting and consistent product cards.

## [x] Product detail, room plans, and channel clarity
- Build detailed product pages with imagery, price when available, dimensions, materials, care, delivery and return information, and related products; do not invent unverified details.
- Show curated room plans with individual product links, transparent sample totals where applicable, and clear sample-data labeling.
- Differentiate direct-sale items from affiliate recommendations; make the purchase path clear and place affiliate disclosures near affiliate links.

## [x] Demo cart and checkout state
- Provide a cart and customer-facing checkout storefront, with any unconfigured commerce or product data clearly treated as demo/sample content. Do not collect payment information or submit live orders while commerce is unconfigured.
- Provide an accessible checkout modal with an order summary, adjustable quantities, removable sample items, subtotal, and clearly disclosed uncalculated freight and tax; completing the demo must not collect payment or submit a real order.

## [x] Journal and editorial links
- Create a journal hub and useful room-planning and buying-guide articles linked to relevant collections and products.

## [x] Brand and customer-service pages
- Build About, FAQ, contact, shipping, returns, and affiliate-disclosure pages; mark unverified policies as drafts.

## [x] Accessibility, responsive design, and SEO foundations
- Implement accessible responsive navigation, page metadata, crawlable internal links, and appropriate SEO foundations.
- Provide a responsive light/dark toggle in the storefront header, persist the selected theme, and keep storefront text and controls legible in both themes.
- Optimize product-grid columns and spacing for tablet and mobile viewports without changing the restored font family or current font-size values.

## [x] Visual identity
- Use the confirmed modern-organic editorial direction: warm ivory (#F5F2EC), limestone (#DED8CE), charcoal (#252725), muted olive (#737563), walnut (#55483E), Newsreader headlines, and Manrope body/UI typography. Clearly identify sample product data and distinguish store-checkout products from affiliate recommendations.

## [x] Safe demo operation
- Keep customer-facing checkout in clearly labeled demo mode until real supplier products, policies, and store ownership/payment setup are configured. Shopify is connected to the newly created development store, but its catalog currently contains zero products; do not imply that sample items are real listings or take live payments/orders.

**Validation evidence:** `pnpm test` passed all 13 tests, `pnpm check` and `pnpm build:static` succeeded, and core storefront routes plus `/manus-routes.json` returned HTTP 200/valid JSON. Mobile (390 × 844) and tablet (768 × 1024) screenshots were reviewed; tablet navigation wrapping was corrected. Dark-mode contrast measured 14.49:1 for primary text, 9.47:1 for muted text, and 8.36:1 for olive accents against the page background.


## Follow-up storefront refinements
- [x] Use a responsive breadcrumb component in the shared layout that reflects the current route hierarchy, linking ancestors and marking the current page.
- [x] Allow shoppers to select up to four products and compare price, room, category, dimensions, materials, color, care, delivery, returns, and warranty side-by-side in an accessible modal.
- [x] Show an accessible confirmation toast after checkout-modal quantity edits or item removal.
- [x] Add automated unit tests for saved light/dark theme restoration, theme toggling, and checkout modal review/completion/reset state transitions.
- [x] Inspect the storefront at simulated mobile (390 × 844) and tablet (768 × 1024) viewports; correct tablet header wrapping and verify dark palette contrast ratios for primary, muted, accent, notice, ribbon, and navigation text.
- [x] Open a reusable, accessible product quick-view modal from product images and names throughout the storefront; show product details and every product-specific image available, support image selection/navigation, keep a link to the full product page, and retain the appropriate direct or affiliate purchase path.
