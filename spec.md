# Specification

## Summary
**Goal:** Add two new kitchen appliance products — Electric Milk Frother and Electric Kehwa Warmer Mug — to both the backend catalog and the frontend store.

**Planned changes:**
- Add "Electric Coffee Beater / Milk Frother" to the backend product catalog with normal price AED 129, Ramadan 2026 offer price AED 99, brands Philips/Geepas/Braun, Kitchen Appliances category, Ramadan badge, and free delivery tag
- Add "Electric Coffee / Kehwa Warmer Mug" to the backend product catalog with normal price AED 199, Ramadan 2026 offer price AED 149, brands Philips/Generic Smart Mug, Kitchen Appliances category, Ramadan badge, and free delivery tag
- Update frontend seed data (useQueries.ts) to include both new products so they appear on the Shop page and HomePage featured listings
- Each product card shows Ramadan offer price, original price with strikethrough, Ramadan 2026 badge, and WhatsApp order button
- Add product detail pages for both new products using the existing ProductDetailPage layout, showing image, description, pricing, brand options, selling points, and WhatsApp order button

**User-visible outcome:** Visitors can browse and order the two new products (Milk Frother and Kehwa Warmer Mug) from the shop grid, homepage featured section, and dedicated product detail pages, with Ramadan 2026 offer pricing and WhatsApp ordering.
