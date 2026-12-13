<div align="center">

![Ghyar Banner](./assets/ghyar-banner.png)

# 🚗 Ghyar (غِـيَـار) — Multi-Vendor Auto Parts Marketplace

**An end-to-end B2C & B2B platform connecting car owners and repair workshops with trusted spare parts suppliers through exact VIN fitment matching, automated workshop quotes (RFQ), and Escrow payment protection.**

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Clean Architecture](https://img.shields.io/badge/Architecture-Clean%20Architecture-2ea44f?style=for-the-badge)](#%EF%B8%8F-clean-architecture-explained)
[![Security](https://img.shields.io/badge/Security-RBAC%20%26%20OTP-orange?style=for-the-badge)](#-core-features)
[![Vercel](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://ghyar-cgsg.vercel.app/)

[🌐 View Live Website](https://ghyar-cgsg.vercel.app/) · [🐞 Report a Bug](https://github.com/ayham-475/Ghyar/issues) · [💡 Request a Feature](https://github.com/ayham-475/Ghyar/issues)

</div>

---

## 📖 Table of Contents
1. [What is Ghyar?](#-what-is-ghyar)
2. [The Problem & Our Solution](#-the-problem--our-solution)
3. [How Ghyar Works (End-to-End Flow)](#-how-ghyar-works-end-to-end-flow)
4. [Core Features](#-core-features)
5. [Clean Architecture Explained](#-clean-architecture-explained)
6. [Database Design Explained (PostgreSQL 3NF)](#-database-design-explained-postgresql-3nf)
7. [How to Run Locally](#-how-to-run-locally)
8. [Screenshots](#-screenshots)
9. [Future Roadmap](#-future-roadmap)
10. [Author](#-author)

---

## 🎯 What is Ghyar?

**Ghyar (غِـيَـار)** is a modern **Multi-Vendor Auto Parts Marketplace** designed for both individual vehicle owners (**B2C**) and auto repair workshops (**B2B**).

Instead of holding physical stock, Ghyar acts as a smart digital bridge. It connects buyers directly with verified spare parts stores (selling **New Genuine**, **Aftermarket**, and **Salvage/Used** parts) while guaranteeing part compatibility, fair pricing, and safe payments.

---

## 💡 The Problem & Our Solution

| ❌ Problems in the Traditional Market | ✅ How Ghyar Solves Them |
| :--- | :--- |
| **Wrong Part Sizes:** Buying parts that do not fit the exact car trim or engine. | **VIN & VCID Fitment Engine:** Matches parts to the exact 17-digit chassis number before checkout. |
| **Slow Workshop Ordering:** Mechanics spend hours calling or messaging shops on WhatsApp for prices. | **Automated B2B RFQ System:** Workshops send one request with photos and receive multiple store bids fast. |
| **Unfair Returns & Fraud:** Buyers returning old damaged parts instead of the new ones purchased. | **Security Seal & Fitment Rules:** Tracks security seal codes and verifies VIN fitment responsibility. |
| **Payment & Commission Disputes:** Unclear platform fees and delayed payouts for store owners. | **Escrow Financial Ledger:** Holds funds safely until delivery and tracks every coin transparently. |

---

## 🔄 How Ghyar Works (End-to-End Flow)

```mermaid
flowchart LR
    A[Car Owner or Workshop] -->|Search by VIN or Send RFQ| B(Smart Fitment Engine)
    B --> C{Unified Cart Checkout}
    C -->|Splits Automatically| D[Vendor Sub-Order A]
    C -->|Splits Automatically| E[Vendor Sub-Order B]
    D & E --> F[Escrow Wallet Hold]
    F -->|Delivery Confirmed| G[Funds Released to Vendors]
```

---

## ✨ Core Features

### 👤 1. Vehicle Owners (B2C)
* **Smart Car & VIN Search:** Find parts by Brand, Model, Year, Engine, OEM Part Number, or **VIN Decoder**.
* **One Cart, Automatic Order Splitting:** Buy items from several stores in one checkout; Ghyar automatically splits the order into separate `vendor_sub_orders` for each store.
* **Clear Part Grades:** Compare **Genuine (OES/OEM)**, **Aftermarket**, and **Salvage** parts by price, warranty days, and preparation time.

### 🔧 2. Repair Workshops (B2B)
* **Request for Quote (RFQ):** Send a list of needed parts with a VIN number and damage photos to multiple suppliers at the same time.
* **Side-by-Side Offer Comparison:** Compare prices, part conditions, and delivery times in one click to award the order.
* **Saved Garage:** Save regular customer cars for quick repeat orders.

### 🏪 3. Suppliers & Store Owners
* **Warehouse Management (WMS):** Track real-time available stock, reserved quantities, and exact warehouse shelf locations (`store_locations`).
* **Escrow Financial Wallet:** Double-entry accounting separating **Pending (Escrow)** and **Available** balances with clear commission logs and bank payout requests.
* **Staff Permissions (RBAC):** Add store employees with custom roles (`OWNER`, `WAREHOUSE_STAFF`) so workers prepare orders without seeing private financial data.

### 🛡️ 4. Platform Rules & Smart Alerts
* **Fair Return & Cancellation Policy:** Protects sellers from late cancellations and blocks unfair returns on electrical parts, while protecting buyers if a VIN-verified part fails to fit.
* **Smart Entity Notifications:** Bilingual (**Arabic / English**) alerts sent via In-App, SMS, and Email based on user roles.

---

## 🏗️ Clean Architecture Explained

Ghyar is built using **Clean Architecture**. This means our code is divided into **4 independent layers** so business rules never depend on the UI framework (**Next.js**) or the database (**PostgreSQL**).

### Why This Matters:
* **Easy to Maintain:** Fixing a UI bug never breaks financial or order calculations.
* **Easy to Test:** Business rules can be tested independently without running a server.
* **Future-Proof:** We can add a mobile app or switch external APIs without rewriting core logic.

```mermaid
flowchart TB
    P[Presentation Layer: Next.js UI & REST API Routes] --> A[Application Layer: Use Cases & Business Workflows]
    A --> D[Domain Layer: Core Entities & Business Rules]
    I[Infrastructure Layer: PostgreSQL, VIN Decoder, SMS/FCM] --> A
    I -.->|Implements Interfaces| D
```

### Folder Structure
```text
src/
├── domain/          # 1. Core Rules: Entities (Order, Part, Wallet) & repository interfaces
├── application/     # 2. Use Cases: Step-by-step actions (SplitCartOrder, SubmitRFQ, SettleEscrow)
├── infrastructure/  # 3. External Tools: PostgreSQL queries, VIN API adapters, SMS & FCM services
└── presentation/    # 4. User Interface: Next.js pages, React components, and REST API endpoints
```

---

## 🗄️ Database Design Explained (PostgreSQL 3NF)

The database is engineered in **PostgreSQL** using **Third Normal Form (3NF)** to eliminate duplicate data and guarantee financial accuracy. It is organized into **5 connected layers**:

```mermaid
erDiagram
    USERS ||--o{ STORES : owns
    USERS ||--o{ WORKSHOPS : owns
    USERS ||--o{ CUSTOMER_ORDERS : places
    USERS ||--o{ RFQ_REQUESTS : submits
    VEHICLE_CONFIGURATIONS ||--o{ PART_COMPATIBILITIES : defines
    MASTER_PARTS ||--o{ PART_COMPATIBILITIES : fits
    MASTER_PARTS ||--o{ SELLER_INVENTORY : listed_in
    STORES ||--o{ SELLER_INVENTORY : manages
    STORES ||--|| VENDOR_WALLETS : has
    CUSTOMER_ORDERS ||--|{ VENDOR_SUB_ORDERS : splits_into
    VENDOR_SUB_ORDERS ||--|{ ORDER_ITEMS : contains
    VENDOR_WALLETS ||--o{ WALLET_LEDGER_TRANSACTIONS : records
```

### The 5 Database Layers:
1. **Identity & Access Control (RBAC):** `users`, `stores`, `workshops`, `store_staff`, `otp_sessions` — handles phone verification, store approval, and team roles.
2. **Vehicle & Fitment Engine:** `vehicle_configurations` (VCID), `vin_decoded_cache`, `master_parts`, `part_compatibilities`, `fitment_criteria` — links exact car fingerprints (engine, trim, year) to compatible parts.
3. **Warehouse & Inventory:** `store_locations`, `seller_inventory`, `inventory_transactions` — tracks available stock, reserved stock, shelf codes, and stock audit logs.
4. **Orders & B2B Quotes:** `customer_orders`, `vendor_sub_orders`, `order_items`, `rfq_requests`, `return_requests` — splits multi-store carts into store sub-orders and tracks security seals.
5. **Escrow Finance & Notifications:** `vendor_wallets`, `wallet_ledger_transactions`, `payout_requests`, `notification_templates`, `system_notifications` — manages escrow holds, commissions, payouts, and role-based alerts.

---

## 🚀 How to Run Locally

Follow these steps to run **Ghyar** on your computer:

### 1. Requirements
* **Node.js** (v18 or higher)
* **PostgreSQL** (v14 or higher)

### 2. Installation
```bash
# Clone the repository
git clone [https://github.com/ayham-475/Ghyar.git](https://github.com/ayham-475/Ghyar.git)

# Open the project folder
cd Ghyar

# Install packages
npm install
```

### 3. Environment Setup
Create a `.env.local` file in the main project folder and add:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/ghyar_db"
NEXT_PUBLIC_API_URL="http://localhost:3000"
JWT_SECRET="your_secret_key_here"
```

### 4. Start the App
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📸 Screenshots

> *Tip: Save screenshots of your app inside a `/screenshots` folder to display them here.*

| Home Page & Car Filter | B2B RFQ & Vendor Dashboard |
| :---: | :---: |
| ![Home Page](./screenshots/home.png) | ![Vendor Dashboard](./screenshots/dashboard.png) |

---

## 🗺️ Future Roadmap

- [x] Normalized 3NF PostgreSQL Schema & Clean Architecture Setup
- [x] B2C Vehicle/VIN Search & Split-Cart Order Engine
- [x] B2B Workshop RFQ & Offer Comparison System
- [ ] Local & International Online Payment Gateways
- [ ] Mobile App (iOS & Android) for Warehouse Barcode Scanning

---

## 👨‍💻 Author

**Ayham Alyaari**  
Senior Computer Science & Information Technology Student (2026)  
🔗 GitHub: [@ayham-475](https://github.com/ayham-475)