```markdown
# Ghyar (غيار) — Multi-Vendor Auto Parts Marketplace

**Ghyar** is a multi-tenant, multi-vendor auto parts marketplace built for individual vehicle owners (`B2C`), repair workshops (`B2B`), and auto parts merchants/warehouses. It combines vehicle-aware catalog discovery, `17-character VIN` decoding and fitment verification, a reverse-auction Request for Quote (`RFQ`) workflow, parent-child split orders across multiple vendors, escrow/settlement accounting, security-seal-protected returns, and multi-channel notifications.

---

## 1. Current State & What Has Been Built

The project is actively transitioning from internal seller/core modules into the final stages of the buyer/customer portal.

### Completed & Developed So Far
* **Core API Client & Environment Pattern (`src/lib/api/`):**
  * Centralized `apiRequest` (and `apiPaginatedRequest` for paginated lists/ledgers) reading `process.env.NEXT_PUBLIC_API_BASE_URL`, attaching session/store headers (`Authorization`, `X-Store-Id`), handling `no-store` requests safely, and normalizing backend/mock errors.
  * Designed around a single `NEXT_PUBLIC_API_BASE_URL` switch so local mock development uses `json-server` (`http://localhost:3001`) while future backend integration (such as Django REST API) can point to `/api/v1` without rewriting feature services.
* **Auth & Session Engine (`src/Hooks/UseContext/`):**
  * `AuthSessionProvider` and `useAuthSession` handling session hydration, cross-tab/same-tab auth sync (`storage` and `ghyar-auth-changed`), role resolution (`guest`, `customer`, `workshop`, `seller`), hierarchical account/facility status (`suspended`, `draft`, `pending_review`, etc.), permission checks (`can`, `canAny`), and default home route resolution.
* **Seller / Merchant Workspace:**
  * **Seller RFQ Console (`src/features/seller-rfq/`):** Service layer, console hook (`useSellerRfqConsole`), pricing modal with buyer total vs. commission vs. net payout calculation and confirmation step, quote withdrawal, and permanent request deletion/ignore confirmation.
  * **Inventory & Warehouse Management (`src/features/inventory/`):** Multi-warehouse/shelf support (`store_locations`), staff attribution (`store_staff`), dual pricing (`selling_price_yer` and `b2b_price_yer`), reserved vs. available quantities, and stock movement auditing (`inventory_transactions`).
  * **Vendor Wallets & Finance:** Escrow balance (`escrow_balance_yer`), available balance (`available_balance_yer`), locked payout balance, ledger entries (`wallet_ledger_transactions`), and payout requests (`payout_requests`).
* **Buyer / Customer Workspace (In Active Build):**
  * **Storefront & Guest Guarding:** Adaptive header (`StorefrontHeader`) switching between guest and authenticated states, guest-only sections/guards where applicable, catalog/category/brand/store sections, and guest vs. authenticated policies (such as gating live `RFQ` submission behind authenticated accounts with local/session preservation where appropriate, and hybrid `LocalStorage` -> DB wishlist sync).
  * **My Garage (`src/app/(buyer)/garage/page.tsx` & `src/features/buyer/garage/`):** Modular UI (`GarageHeaderStats`, `ActiveVehicleBanner`, `SavedVehicleCard`, `AddEditVehicleModal`, `DeleteVehicleConfirmModal`) with `17-character VIN` validation/decoding, cascading vehicle tree selection (`Brand -> Model -> Generation -> Year -> Engine`), default active vehicle switching, and edit/delete flows. *(Also verify route placement if `/client/myCars` is used.)*
  * **My Orders, Shipments & Returns (`src/app/(buyer)/orders/page.tsx` & `src/features/buyer/orders/`):** Modular UI (`BuyerOrdersStatsBar`, `UnifiedOrderCard`, `SubOrderShipmentCard`, `ReturnRequestModal`) displaying unified invoices (`customer_orders`), per-merchant sub-orders (`vendor_sub_orders`), tracking numbers, pickup verification codes, `is_fitment_verified` badges, `security_seal_code` values, delivery confirmation, and return requests reflecting seal integrity and fitment verification.

### Next Up on the Roadmap
* **Customer / Workshop RFQ & Quote Comparison:** Submitting custom part requests (`part_requests`, `part_request_items`, `part_request_images`), reviewing vendor quotes (`seller_quotes`, `seller_quote_items`, `seller_quote_images`), and awarding full or partial quotes into checkout.
* **Cart & Checkout Flow:** Unified cart (`carts`, `cart_items`) combining direct catalog inventory and awarded `RFQ` items, temporary stock reservations (`inventory_reservations`), payment requests/receipts (`payment_requests`, `payment_receipts`), and escrow hold visibility.
* **End-to-End Mock & Backend Wiring:** Connecting mock fixtures/hooks cleanly to `json-server` collections and later to live backend endpoints.

---

## 2. Project Folder Structure (Target & Active Layout)

```text
├── .env.local                                  # Local environment variables (gitignored)
├── .env.example                                # Template environment variables
├── .npmrc                                      # Optional npm config (e.g. legacy-peer-deps=true)
├── db.json                                     # json-server mock database
└── src/
    ├── app/
    │   ├── page.tsx                            # Public / Guest storefront landing page
    │   ├── layout.tsx                          # Root layout & providers
    │   ├── (buyer)/                            # Buyer & Workshop routes
    │   │   ├── client/page.tsx                 # Customer home workspace
    │   │   ├── garage/page.tsx                 # My Garage vehicle management
    │   │   └── orders/page.tsx                 # My Orders, sub-order tracking & returns
    │   └── dashboard/                          # Seller / Merchant portal routes
    ├── features/
    │   ├── buyer/
    │   │   ├── garage/                         # garage.types.ts, mock data, garage components
    │   │   └── orders/                         # buyerOrders.types.ts, mock data, orders components
    │   ├── seller-rfq/                         # Seller RFQ types, service, hook, modals
    │   ├── inventory/                          # Seller inventory & warehouse features
    │   ├── products/                           # Product cards, store cards, brand sections
    │   └── categories/                         # Main & maintenance categories
    ├── Components/
    │   ├── shared/                             # StorefrontHeader, GuestHeader, BuyerHeader
    │   └── layout/                             # Footer & layout shells
    ├── Hooks/UseContext/                       # AuthSessionProvider & useAuthSession
    └── lib/api/                                # apiRequest, apiPaginatedRequest, endpoints

```

---

## 3. Database & Domain Architecture (7 Core Pillars)

The platform data model is structured around **7 interconnected domains** (41 tables in the full schema):

| Domain | Core Tables | Architectural & Business Role |
| --- | --- | --- |
| **1. Identity & Organizations** | `users`, `stores`, `workshops` | Unified identity with cumulative roles, separating personal account state from store/workshop verification, commercial/tax details, and city. |
| **2. Vehicles, Catalog & Fitment** | `vehicle_brands`, `vehicle_models`, `vehicle_generations`, `engines`, `vehicle_configurations`, `vin_decoded_cache`, `user_saved_vehicles`, `part_manufacturers`, `part_categories`, `master_parts`, `part_supersessions`, `part_cross_references`, `part_compatibilities`, `fitment_criteria` | Separates exact vehicle configuration (`VCID`) from master parts, supports `VIN` decoding/caching, tracks supersessions & cross-references, and enforces fitment rules. |
| **3. Warehouse Management (WMS)** | `store_locations`, `store_staff`, `seller_inventory`, `seller_inventory_images`, `inventory_transactions` | Supports shelf codes (`shelf_code`), `available_qty` vs. `reserved_qty`, retail (`selling_price_yer`) vs. workshop (`b2b_price_yer`) pricing, and staff-attributed stock audit logs. |
| **4. Reverse Marketplace (RFQ)** | `store_specialties`, `part_requests`, `part_request_items`, `part_request_images`, `seller_quotes`, `seller_quote_items`, `seller_quote_images` | Routes requests to specialized stores, supports partial/complete quote awarding, and requires real photos for salvage/remanufactured parts. |
| **5. Cart & Atomic Reservations** | `carts`, `cart_items`, `inventory_reservations` | Combines direct inventory and awarded `RFQ` quote items (`source_type`), supports multi-vehicle/selective checkout, and locks stock temporarily during checkout. |
| **6. Split Orders, Returns & Finance** | `customer_orders`, `vendor_sub_orders`, `order_items`, `vendor_wallets`, `wallet_ledger_transactions`, `payout_requests` | Splits a unified buyer order into per-merchant sub-orders, protects disputes via `is_fitment_verified` and `security_seal_code`, and tracks escrow vs. available balances in a ledger. |
| **7. Multi-Channel Notifications** | `notification_templates`, `notification_template_contents`, `system_notifications`, `notification_read_receipts`, `communication_logs` | Routes notifications by entity/role across templates and channels (in-app, WhatsApp, SMS, email) with delivery tracking. |

---

## 4. Environment Variables

Create `.env.local` in the project root:

```env
# Mock backend via json-server (root collections without /api/v1)
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001

# Real backend API (uncomment and update when switching away from json-server)
# NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1

NEXT_PUBLIC_APP_NAME=غيار | Ghyar

```

* **Restart after edits:** Always restart `npm run dev` after creating or modifying `.env.local`.
* **Vercel deployment:** Add `NEXT_PUBLIC_API_BASE_URL` under **Project Settings -> Environment Variables** on Vercel and trigger a **Redeploy**.

---

## 5. Local Setup & Running the Project

1. **Install dependencies:**
```bash
npm install --legacy-peer-deps

```


*(Required when peer dependency ranges—such as `recharts` with React 19 or `@typescript-eslint` with newer TypeScript versions—conflict under strict `npm install`.)*
2. **Run `json-server` on port `3001`:**
```bash
npx json-server --watch db.json --port 3001

```


* Ensure `db.json` has valid JSON syntax and top-level keys without `/` characters (use `_` instead and map routes if needed).
* Note that newer `json-server` versions may reject legacy flags like `--routes`.


3. **Run Next.js:**
```bash
npm run dev

```



---

## 6. Engineering Rules & Troubleshooting Notes for Developers

* **Parent-Child Order Isolation:** Merchants only operate on `vendor_sub_orders` and `order_items` belonging to their `store_id`; buyers see the unified `customer_orders` invoice plus per-store shipment tracking and pickup verification codes.
* **Returns & Dispute Guardrails:** Always preserve `is_fitment_verified` and `security_seal_code` on order items so return flows accurately communicate seal integrity checks and reverse-shipping responsibility.
* **Guest vs. Auth Boundaries:** Keep guest browsing smooth while protecting live `RFQ` dispatch and persistent account mutations behind authenticated sessions (merging local/session wishlist or cart items into user records upon login).
* **Next.js App Router Health:**
* Every `page.tsx` and `layout.tsx` must export a valid React component as `export default`.
* Keep folder and import casing exact (`src/Components/...`, `src/features/...`) so builds succeed on case-sensitive Linux/Vercel environments.
* If a page throws `The default export is not a React Component` after moving/editing files or layouts, clear `.next` and restart `npm run dev`.



```

```