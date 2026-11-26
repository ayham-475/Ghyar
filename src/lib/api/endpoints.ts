

export const API_ENDPOINTS = {
  login: "users", // أو البحث داخل users
  register: "users",
  users: "users",
  stores: "stores",
     orders: "orders", 
     inventory:"inventories",//<-- هذا السطر يجب أن يكون موجوداً ومكتوباً بشكل صحيح

  workshops: "workshops",
  checkSlug: "stores",
  // مسارات منظومة الإدارة المالية للتاجر[cite: 7]
  vendorWallets: 'vendor_wallets',
  walletLedgerTransactions: 'wallet_ledger_transactions',
  payoutRequests: 'payout_requests',
  carts: '/CartsData',
  cartItems: '/cart_items',
  inventoryReservations: '/inventory_reservations',
} as const;