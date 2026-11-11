export type FinanceTabType = 'ledger' | 'receipts' | 'payouts' | 'wallet';

export type TransactionDirection = 'in' | 'out';

export type TransactionCategory =
  | 'ORDER_SETTLEMENT'     // إيداع صافي مبيعات طلب مكتمل
  | 'PLATFORM_COMMISSION'  // اقتطاع عمولة منصة غيار (5%)
  | 'PAYOUT_TRANSFER'      // سحب أرباح لحساب التاجر
  | 'ESCROW_RECEIPT'       // إيصال سداد طلب (معلق بالضمان حتى التسليم)
  | 'CANCEL_COMPENSATION'  // تعويض أجور فك وتجهيز طلب ملغي
  | 'RETURN_PENALTY';      // خصم رسوم توصيل عكسي لطلب مرتجع

export type ReferenceBadgeType = 'order' | 'payout' | 'cancel' | 'return';

export type GatewayType =
  | 'محفظة الضمان (Escrow)'
  | 'بنك الكريمي (Kuraimi)'
  | 'محفظة جوالي (Jawali)'
  | 'محفظة ون كاش (OneCash)'
  | 'تسوية إلغاء تلقائية'
  | 'لجنة النزاعات (غيار)';

export type TransactionStatus = 'مكتملة' | 'معلق' | 'مرفوض';

export interface WalletSummaryStats {
  availableBalanceYer: number;
  walletStatus: 'Active' | 'Frozen';
  heldBalanceYer: number;
  monthlyNetSalesYer: number;
  platformCommissionRate: number;
  totalWithdrawnYer: number;
  completedPayoutsCount: number;
  pendingPayoutsCount: number;
}

export interface WalletTransaction {
  id: string;
  title: string;
  subtitle: string;
  category: TransactionCategory;
  direction: TransactionDirection;
  relatedRefLabel: string;
  relatedRefType: ReferenceBadgeType;
  gatewayName: GatewayType;
  gatewayRef: string;
  amountYer: number;
  balanceAfterYer: number;
  status: TransactionStatus;
  date: string;
}

// --- عقود الواجهة الثالثة: القيود المحاسبية وسندات القيد ---

export interface LedgerSummaryStats {
  totalCreditYer: number;       // + 4,120,000
  totalDebitYer: number;        // - 2,270,000
  stableBalanceYer: number;     // 1,850,000
  lastTrxId: string;            // #TRX-9084
  heldPendingYer: number;       // 420,000
  pendingReceiptsCount: number; // 3 إيصالات
}

export interface AccountingEntryBreakdown {
  orderNumber: string;          // #1026
  walletId: string;             // #WLT-104
  totalInvoiceYer: number;      // 275,000
  deliveryFeeYer: number;       // 0.00
  commissionRate: number;       // 5
  commissionYer: number;        // 13,750
  netCreditedYer: number;       // 261,250
  balanceAfterYer: number;      // 1,850,000
}

export interface PaymentReceiptInfo {
  receiptId: string;            // #8821094
  gatewayName: string;          // محفظة جوالي
  referenceNumber: string;      // JWL-8821094
  verificationMethod: 'auto_sms' | 'manual_audit';
  statementText: string;        // تسوية مبيعات 3 قطع غيار تويوتا
  verified: boolean;
  customerName: string;
  customerPhone: string;
  paidAt: string;
}

export interface LedgerEntryItem {
  id: string;                   // #TRX-9084
  title: string;                // إيداع صافي مبيعات طلب #1026 (محمد علي)
  timestampText: string;        // #TRX-9084 • 15/05/2024 10:45 AM
  extraNote: string;            // تحويل آلي من الضمان بعد استلام العميل (محمد علي)
  extraNoteColor?: 'blue' | 'amber' | 'slate';
  category: TransactionCategory;
  direction: TransactionDirection;
  gatewayShortName: string;     // محفظة جوالي
  gatewayCode: string;          // JWL-8821094
  amountYer: number;            // 261,250
  balanceAfterText: string;     // 1,850,000 أو "رصيد معلق"
  status: TransactionStatus;
  isHighlightedPending?: boolean;
  accountingBreakdown: AccountingEntryBreakdown;
  receiptInfo: PaymentReceiptInfo;
}

// --- عقود تبويب إيصالات سداد العملاء (18) ---

export type ReceiptEscrowStatus =
  | 'تم الإفراج للمحفظة'
  | 'معلق بالضمان (Escrow)'
  | 'قيد المطابقة اليدوية';

export interface CustomerPaymentReceipt {
  id: string;                   // #RCP-8821
  trxId: string;                // #TRX-9084
  orderId: string;              // #1026
  customerName: string;
  customerPhone: string;
  gatewayName: string;
  referenceNumber: string;      // JWL-8821094
  amountYer: number;
  verificationMethod: 'auto_sms' | 'manual_audit';
  escrowStatus: ReceiptEscrowStatus;
  paidAt: string;
  itemsSummary: string;
}

// --- عقود طلبات سحب الأرباح ---

export type PayoutStatus = 'قيد المراجعة' | 'مكتمل' | 'مرفوض';
export type PayoutFilterType = 'ALL' | 'قيد المراجعة' | 'مكتمل' | 'مرفوض';
export type PayoutMethodId = 'kuraimi' | 'jawali' | 'onecash' | 'tadhamon';

export interface PayoutGatewayOption {
  id: PayoutMethodId;
  name: string;
  fullName: string;
  feeYer: number;
  accountLabel: string;
  defaultAccountNumber: string;
  defaultAccountDetails: string;
}

export interface PayoutRequest {
  id: string;
  methodId: PayoutMethodId;
  methodName: string;
  fullMethodName: string;
  accountNumber: string;
  beneficiaryName: string;
  dateShort: string;
  createdAt: string;
  processedAt?: string;
  requestedAmountYer: number;
  transferFeeYer: number;
  netTransferredYer: number;
  status: PayoutStatus;
  receiptRef?: string;
  beneficiaryStoreName?: string;
  adminNotes?: string;
  rejectionReason?: string;
}