export const API_ENDPOINTS = {
  login: "users", // أو البحث داخل users
  register: "users",
  users: "users",
  stores: "stores",
  inventory: "inventories", //<-- هذا السطر يجب أن يكون موجوداً ومكتوباً بشكل صحيح
  workshops: "workshops",
  checkSlug: "stores",
  // مسارات منظومة الإدارة المالية للتاجر
  vendorWallets: 'vendor_wallets',
  walletLedgerTransactions: 'wallet_ledger_transactions',
  payoutRequests: 'payout_requests',
  carts: '/carts',
  cartItems: '/cart_items',
  inventoryReservations: '/inventory_reservations',

  // الجداول الجديدة غير الموجودة فقط (الطلبات الموحدة والمجزأة وسندات السداد)
  customerOrders: 'customer_orders',
  vendorSubOrders: 'vendor_sub_orders',
  orderItems: 'order_items',
  paymentRequests: 'payment_requests',
  paymentReceipts: '/payment_receipts',

  partRequests: '/part_requests',
partRequestItems: '/part_request_items',
partRequestImages: '/part_request_images',
sellerQuotes: '/seller_quotes',
sellerQuoteItems: '/seller_quote_items',
sellerQuoteImages: '/seller_quote_images',
} as const;