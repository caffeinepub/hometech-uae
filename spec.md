# Specification

## Summary
**Goal:** Fix the cart so that clicking the cart icon in the Navbar opens a functional cart drawer/modal showing all added items.

**Planned changes:**
- Implement a cart drawer or modal component that opens when the cart icon/badge in the Navbar is clicked
- Display all cart items (name, quantity, price) with individual remove buttons and a subtotal
- Add a close action so the user can dismiss the cart and return to browsing
- Connect the cart drawer/modal to the existing CartContext (useCart hook) so the badge count and panel contents always stay in sync

**User-visible outcome:** Users can add a product to the cart and immediately open the cart panel by clicking the cart icon, see their items listed with a subtotal, remove items, and close the panel — all without a page refresh.
