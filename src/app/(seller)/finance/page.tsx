'use client';
import { FinanceSubHeader } from '../../../features/finance/components/FinanceSubHeader';
import { WalletStatsGrid } from '../../../features/finance/components/WalletStatsGrid';
import { WalletFilterBar } from '../../../features/finance/components/WalletFilterBar';
import { WalletTransactionsTable } from '../../../features/finance/components/WalletTransactionsTable';

import React, { useState, useMemo } from 'react';
import {
  FinanceTabType,
  PayoutFilterType,
  PayoutRequest,
} from '../../../features/finance/types';
import {
  WALLET_STATS_MOCK,
  WALLET_TRANSACTIONS_MOCK,
  PAYOUT_REQUESTS_MOCK,
  PAYOUT_GATEWAYS_MOCK,
}  from '../../../features/finance/data/finance.mock';

import { PayoutsListPanel } from '../../../features/finance/components/PayoutsListPanel';
import { PayoutDetailsPanel } from '../../../features/finance/components/PayoutDetailsPanel';
import { CreatePayoutModal } from '../../../features/finance/components/CreatePayoutModal';

export default function SellerFinancePage() {
  const [activeTab, setActiveTab] = useState<FinanceTabType>('payouts');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isNewPayoutModalOpen, setIsNewPayoutModalOpen] =
    useState<boolean>(false);

  // حالة قائمة طلبات السحب والطلب المحدد (الواجهة 2 و 3)
  const [payoutsList, setPayoutsList] =
    useState<PayoutRequest[]>(PAYOUT_REQUESTS_MOCK);
  const [selectedPayoutId, setSelectedPayoutId] = useState<string>('#PAY-402');
  const [payoutFilter, setPayoutFilter] = useState<PayoutFilterType>('ALL');
  const [availableBalance, setAvailableBalance] = useState<number>(
    WALLET_STATS_MOCK.availableBalanceYer
  );

  // حالات الفلترة التفاعلية لتبويب المحفظة (الواجهة 1)
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedDirection, setSelectedDirection] = useState<string>('ALL');
  const [selectedGateway, setSelectedGateway] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // فلترة معاملات المحفظة (الواجهة 1)
  const filteredTransactions = useMemo(() => {
    return WALLET_TRANSACTIONS_MOCK.filter((trx) => {
      const matchesCategory =
        selectedCategory === 'ALL' || trx.category === selectedCategory;
      const matchesDirection =
        selectedDirection === 'ALL' || trx.direction === selectedDirection;
      const matchesGateway =
        selectedGateway === 'ALL' || trx.gatewayName === selectedGateway;

      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        trx.relatedRefLabel.toLowerCase().includes(query) ||
        trx.gatewayRef.toLowerCase().includes(query) ||
        trx.title.toLowerCase().includes(query) ||
        trx.subtitle.toLowerCase().includes(query);

      return (
        matchesCategory &&
        matchesDirection &&
        matchesGateway &&
        matchesSearch
      );
    });
  }, [selectedCategory, selectedDirection, selectedGateway, searchQuery]);

  // فلترة سجل طلبات السحب (الواجهة 2)
  const filteredPayouts = useMemo(() => {
    if (payoutFilter === 'ALL') return payoutsList;
    return payoutsList.filter((item) => item.status === payoutFilter);
  }, [payoutsList, payoutFilter]);

  const selectedPayout = useMemo(() => {
    return (
      payoutsList.find((p) => p.id === selectedPayoutId) || payoutsList[0]
    );
  }, [payoutsList, selectedPayoutId]);

  const handleResetWalletFilters = () => {
    setSelectedCategory('ALL');
    setSelectedDirection('ALL');
    setSelectedGateway('ALL');
    setSearchQuery('');
    setCurrentPage(1);
  };

  // إضافة طلب سحب جديد من المودال (الواجهة 3)
  const handleAddNewPayout = (newPayout: PayoutRequest) => {
    setPayoutsList((prev) => [newPayout, ...prev]);
    setSelectedPayoutId(newPayout.id);
    setAvailableBalance((prev) =>
      Math.max(0, prev - newPayout.requestedAmountYer)
    );
    setActiveTab('payouts');
  };

  return (
    <div className="space-y-4 max-w-[1400px] mx-auto pb-6" dir="rtl">
      
      {/* 1. شريط التبويبات الكبسولية وأزرار الإجراءات المالية */}
      <FinanceSubHeader
        activeTab={activeTab}
        onTabChange={setActiveTab}
        payoutsCount={payoutsList.length}
        availableBalanceYer={availableBalance}
        onOpenNewPayoutModal={() => setIsNewPayoutModalOpen(true)}
      />

      {/* 2. محتوى الواجهة الأولى: المحفظة وسجل المعاملات المالية */}
      {activeTab === 'wallet' && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <WalletStatsGrid
            stats={{
              ...WALLET_STATS_MOCK,
              availableBalanceYer: availableBalance,
            }}
          />

          <WalletFilterBar
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedDirection={selectedDirection}
            onDirectionChange={setSelectedDirection}
            selectedGateway={selectedGateway}
            onGatewayChange={setSelectedGateway}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onResetFilters={handleResetWalletFilters}
          />

          <WalletTransactionsTable
            transactions={filteredTransactions}
            totalCount={148}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        </div>
      )}

      {/* 3. محتوى الواجهة الثانية: إدارة طلبات سحب الأرباح والحوالات */}
      {activeTab === 'payouts' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch animate-in fade-in duration-300">
          {/* النصف الأيمن (7 أعمدة): سجل طلبات السحب وتفاصيل المرفوض */}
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

          {/* النصف الأيسر (5 أعمدة): تفاصيل الحوالة المحددة وإشعار التحويل */}
          <div className="lg:col-span-5">
            <PayoutDetailsPanel payout={selectedPayout} />
          </div>
        </div>
      )}

      {/* 4. الواجهة الثالثة: النافذة المنبثقة لإنشاء طلب سحب أرباح جديد */}
      <CreatePayoutModal
        isOpen={isNewPayoutModalOpen}
        onClose={() => setIsNewPayoutModalOpen(false)}
        availableBalanceYer={availableBalance}
        heldBalanceYer={WALLET_STATS_MOCK.heldBalanceYer}
        gateways={PAYOUT_GATEWAYS_MOCK}
        onSubmitPayout={handleAddNewPayout}
      />

    </div>
  );
}