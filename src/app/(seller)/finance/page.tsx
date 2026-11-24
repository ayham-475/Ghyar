'use client';
import { FinanceSubHeader } from '../../../features/finance/components/FinanceSubHeader';
import { WalletStatsGrid } from '../../../features/finance/components/WalletStatsGrid';
import { WalletFilterBar } from '../../../features/finance/components/WalletFilterBar';
import { WalletTransactionsTable } from '../../../features/finance/components/WalletTransactionsTable';

import React, { useState, useMemo, useEffect,useContext } from 'react';
import { PayoutsListPanel } from '../../../features/finance/components/PayoutsListPanel';
import { PayoutDetailsPanel } from '../../../features/finance/components/PayoutDetailsPanel';
import { CreatePayoutModal } from '../../../features/finance/components/CreatePayoutModal';


import {
  CustomerPaymentReceipt,
  FinanceTabType,
  LedgerEntryItem,
  PayoutFilterType,
  WalletSummaryStats,
  WalletTransaction,
  PayoutRequest,
} from '../../../features/finance/types';
import {
  WALLET_STATS_MOCK,
  WALLET_TRANSACTIONS_MOCK,
  PAYOUT_REQUESTS_MOCK,
  PAYOUT_GATEWAYS_MOCK,
  LEDGER_STATS_MOCK,
  LEDGER_ENTRIES_MOCK,
  CUSTOMER_RECEIPTS_MOCK,

} from '../../../features/finance/data/finance.mock';



import { LedgerStatsGrid } from '../../../features/finance/components/LedgerStatsGrid';
import { LedgerFilterBar } from '../../../features/finance/components/LedgerFilterBar';
import { LedgerEntriesTable } from '../../../features/finance/components/LedgerEntriesTable';
import { AccountingVoucherPanel } from '../../../features/finance/components/AccountingVoucherPanel';
import { CustomerReceiptsTab } from '../../../features/finance/components/CustomerReceiptsTab';
import { ReceiptPreviewModal } from '../../../features/finance/components/ReceiptPreviewModal';
import { FinanceService } from '../../../features/finance/services/finance.service';
import { StoreDataContext } from '../../../Hooks/UseContext/useMerchantStore';
export default function SellerFinancePage() {
  const {store}=useContext(StoreDataContext);
  // التبويب الافتراضي يفتح على الواجهة الثالثة (سجل المعاملات المالية والقيود المحاسبية)
  const [activeTab, setActiveTab] = useState<FinanceTabType>('wallet');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isNewPayoutModalOpen, setIsNewPayoutModalOpen] =useState<boolean>(false);

  // حالة الواجهة الثالثة (سجل المعاملات والقيود المحاسبية)
  const [selectedLedgerId, setSelectedLedgerId] = useState<string>('#TRX-9084');
  const [ledgerCategory, setLedgerCategory] = useState<string>('ALL');
  const [ledgerDirection, setLedgerDirection] = useState<string>('ALL');
  const [ledgerGateway, setLedgerGateway] = useState<string>('ALL');
  const [ledgerDateRange, setLedgerDateRange] = useState<string>(
    '01/05/2024 - 15/05/2024'
  );
  const [ledgerRefQuery, setLedgerRefQuery] = useState<string>('');
  const [previewModalEntry, setPreviewModalEntry] =
    useState<LedgerEntryItem | null>(null);

  // حالة طلبات السحب والحوالات
  const [payoutsList, setPayoutsList] =useState<PayoutRequest[]>(PAYOUT_REQUESTS_MOCK);
  const [selectedPayoutId, setSelectedPayoutId] = useState<string>('#PAY-402');
  const [payoutFilter, setPayoutFilter] = useState<PayoutFilterType>('ALL');
  const [availableBalance, setAvailableBalance] = useState<number>(
    WALLET_STATS_MOCK.availableBalanceYer
  );

  // حالة فلترة المحفظة السريعة
  const [walletCategory, setWalletCategory] = useState<string>('ALL');
  const [walletDirection, setWalletDirection] = useState<string>('ALL');
  const [walletGateway, setWalletGateway] = useState<string>('ALL');
  const [walletSearch, setWalletSearch] = useState<string>('');

  // فلترة القيود المحاسبية (الواجهة الثالثة)
  const filteredLedgerEntries = useMemo(() => {
    return LEDGER_ENTRIES_MOCK.filter((entry) => {
      const matchesCategory =
        ledgerCategory === 'ALL' || entry.category === ledgerCategory;
      const matchesDirection =
        ledgerDirection === 'ALL' || entry.direction === ledgerDirection;
      const matchesGateway =
        ledgerGateway === 'ALL' || entry.gatewayShortName === ledgerGateway;

      const q = ledgerRefQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        entry.id.toLowerCase().includes(q) ||
        entry.gatewayCode.toLowerCase().includes(q) ||
        entry.title.toLowerCase().includes(q) ||
        entry.timestampText.toLowerCase().includes(q);

      return (
        matchesCategory &&
        matchesDirection &&
        matchesGateway &&
        matchesQuery
      );
    });
  }, [ledgerCategory, ledgerDirection, ledgerGateway, ledgerRefQuery]);

  // القيد المحدد حالياً لعرضه في بطاقة السند على اليسار
  const selectedLedgerEntry = useMemo(() => {
    return (
      LEDGER_ENTRIES_MOCK.find((e) => e.id === selectedLedgerId) ||
      LEDGER_ENTRIES_MOCK[0]
    );
  }, [selectedLedgerId]);

  // فلترة معاملات المحفظة
  const filteredWalletTransactions = useMemo(() => {
    return WALLET_TRANSACTIONS_MOCK.filter((trx) => {
      const matchesCategory =
        walletCategory === 'ALL' || trx.category === walletCategory;
      const matchesDirection =
        walletDirection === 'ALL' || trx.direction === walletDirection;
      const matchesGateway =
        walletGateway === 'ALL' || trx.gatewayName === walletGateway;
      const q = walletSearch.trim().toLowerCase();
      const matchesSearch =
        !q ||
        trx.relatedRefLabel.toLowerCase().includes(q) ||
        trx.gatewayRef.toLowerCase().includes(q) ||
        trx.title.toLowerCase().includes(q);
      return (
        matchesCategory &&
        matchesDirection &&
        matchesGateway &&
        matchesSearch
      );
    });
  }, [walletCategory, walletDirection, walletGateway, walletSearch]);

  // فلترة طلبات السحب
  const filteredPayouts = useMemo(() => {
    if (payoutFilter === 'ALL') return payoutsList;
    return payoutsList.filter((item) => item.status === payoutFilter);
  }, [payoutsList, payoutFilter]);

  const selectedPayout = useMemo(() => {
    return (
      payoutsList.find((p) => p.id === selectedPayoutId) || payoutsList[0]
    );
  }, [payoutsList, selectedPayoutId]);

  const handleAddNewPayout = (newPayout: PayoutRequest) => {
    setPayoutsList((prev) => [newPayout, ...prev]);
    setSelectedPayoutId(newPayout.id);
    setAvailableBalance((prev) =>
      Math.max(0, prev - newPayout.requestedAmountYer)
    );
    setActiveTab('payouts');
  };

  // فتح معاينة الإشعار من تبويب إيصالات سداد العملاء
  const handlePreviewCustomerReceipt = (rcp: CustomerPaymentReceipt) => {
    const matchedEntry =
      LEDGER_ENTRIES_MOCK.find((e) => e.id === rcp.trxId) ||
      LEDGER_ENTRIES_MOCK[0];
    setPreviewModalEntry(matchedEntry);
  };

  const [Wallet,SetWallet]=useState<WalletSummaryStats>()
  const [payout,Setpayout]=useState<WalletTransaction>()
  const [Ledger,SetLedger]=useState<PayoutRequest>()

  
      useEffect(()=>{
        async function FetchDataFinince(){
        const {wallets,ledgers,payouts}= await FinanceService.GetFinanceData('6c33',1);
         if(wallets){
          SetWallet(wallets);}         
         if(payouts){
          Setpayout }

         if(ledgers){
          SetLedger
         }
        }
        FetchDataFinince()
           
      },[])
      console.log("data : ",Wallet,payout,Ledger)
      
  return (
    <div className="space-y-4 max-w-[1400px] mx-auto pb-6" dir="rtl">
      
      {/* 1. شريط التبويبات الموحد وأزرار الإجراءات */}
      <FinanceSubHeader
        activeTab={activeTab}
        onTabChange={setActiveTab}
        payoutsCount={payoutsList.length}
        receiptsCount={5}
        availableBalanceYer={availableBalance}
        onOpenNewPayoutModal={() => setIsNewPayoutModalOpen(true)}
      />

      {/* 2. الواجهة الثالثة: سجل المعاملات المالية والقيود المحاسبية */}
      {activeTab === 'ledger' && (
        <div className="space-y-4 animate-in fade-in duration-300">
          {/* البطاقات الأربع (Credit+, Debit-, Balance, Held) */}
          <LedgerStatsGrid
            stats={{
              ...LEDGER_STATS_MOCK,
              stableBalanceYer: availableBalance,
            }}
          />

          {/* شريط الفلترة المحاسبي */}
          <LedgerFilterBar
            selectedCategory={ledgerCategory}
            onCategoryChange={setLedgerCategory}
            selectedDirection={ledgerDirection}
            onDirectionChange={setLedgerDirection}
            selectedGateway={ledgerGateway}
            onGatewayChange={setLedgerGateway}
            dateRange={ledgerDateRange}
            onDateRangeChange={setLedgerDateRange}
            referenceQuery={ledgerRefQuery}
            onReferenceQueryChange={setLedgerRefQuery}
          />

          {/* العرض المقسوم: جدول القيود (يمين 8 أعمدة) + بطاقة سند القيد (يسار 4 أعمدة) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-8">
              <LedgerEntriesTable
                entries={filteredLedgerEntries}
                selectedEntryId={selectedLedgerEntry.id}
                onSelectEntry={setSelectedLedgerId}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
                totalCount={148}
              />
            </div>

            <div className="lg:col-span-4">
              <AccountingVoucherPanel
                entry={selectedLedgerEntry}
                onOpenReceiptModal={(entry) => setPreviewModalEntry(entry)}
              />
            </div>
          </div>
        </div>
      )}

      {/* 3. الواجهة المضافة: تبويب إيصالات سداد العملاء (18) */}
      {activeTab === 'receipts' && (
        <CustomerReceiptsTab
          receipts={CUSTOMER_RECEIPTS_MOCK}
          onPreviewReceipt={handlePreviewCustomerReceipt}
        />
      )}

      {/* 4. الواجهة الثانية: إدارة طلبات سحب الأرباح والحوالات */}
      {activeTab === 'payouts' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch animate-in fade-in duration-300">
          <div className="lg:col-span-7">
            <PayoutsListPanel
              payouts={filteredPayouts}
              totalCount={payoutsList.length}
              selectedPayoutId={selectedPayout.id}
              onSelectPayout={setSelectedPayoutId}
              activeFilter={payoutFilter}
              onFilterChange={setPayoutFilter}
              onRetryRejectedPayout={() => setIsNewPayoutModalOpen(true)}
            />
          </div>

          <div className="lg:col-span-5">
            <PayoutDetailsPanel payout={selectedPayout} />
          </div>
        </div>
      )}

      {/* 5. الواجهة الأولى: المحفظة السريعة */}
      {activeTab === 'wallet' && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <WalletStatsGrid
            stats={{
              ...WALLET_STATS_MOCK,
              availableBalanceYer: availableBalance,
            }}
          />

          <WalletFilterBar
            selectedCategory={walletCategory}
            onCategoryChange={setWalletCategory}
            selectedDirection={walletDirection}
            onDirectionChange={setWalletDirection}
            selectedGateway={walletGateway}
            onGatewayChange={setWalletGateway}
            searchQuery={walletSearch}
            onSearchChange={setWalletSearch}
            onResetFilters={() => {
              setWalletCategory('ALL');
              setWalletDirection('ALL');
              setWalletGateway('ALL');
              setWalletSearch('');
            }}
          />

          <WalletTransactionsTable
            transactions={filteredWalletTransactions}
            totalCount={148}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        </div>
      )}

      {/* 6. النافذة المنبثقة لإنشاء طلب سحب أرباح جديد */}
      <CreatePayoutModal
        isOpen={isNewPayoutModalOpen}
        onClose={() => setIsNewPayoutModalOpen(false)}
        availableBalanceYer={availableBalance}
        heldBalanceYer={WALLET_STATS_MOCK.heldBalanceYer}
        gateways={PAYOUT_GATEWAYS_MOCK}
        onSubmitPayout={handleAddNewPayout}
      />

      {/* 7. النافذة المنبثقة لمعاينة وتكبير إشعار السداد وسند القيد */}
      <ReceiptPreviewModal
        entry={previewModalEntry}
        onClose={() => setPreviewModalEntry(null)}
      />

    </div>
  );
}