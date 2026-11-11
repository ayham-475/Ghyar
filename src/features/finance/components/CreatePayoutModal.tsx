'use client';

import React, { useState } from 'react';
import { X, Check, CheckCircle2 } from 'lucide-react';
import {
  PayoutGatewayOption,
  PayoutMethodId,
  PayoutRequest,
} from '../types';

interface CreatePayoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  availableBalanceYer: number;
  heldBalanceYer: number;
  gateways: PayoutGatewayOption[];
  onSubmitPayout: (newPayout: PayoutRequest) => void;
}

export const CreatePayoutModal = ({
  isOpen,
  onClose,
  availableBalanceYer,
  heldBalanceYer,
  gateways,
  onSubmitPayout,
}: CreatePayoutModalProps) => {
  const [selectedMethodId, setSelectedMethodId] =
    useState<PayoutMethodId>('kuraimi');
  const [requestedAmount, setRequestedAmount] = useState<number>(500000);
  const [accountNumber, setAccountNumber] = useState<string>('300148921');
  const [accountDetails, setAccountDetails] = useState<string>(
    'أحمد محمد العريفي - فرع الزبيري'
  );

  if (!isOpen) return null;

  const selectedGateway =
    gateways.find((g) => g.id === selectedMethodId) || gateways[0];

  const handleSelectGateway = (gateway: PayoutGatewayOption) => {
    setSelectedMethodId(gateway.id);
    setAccountNumber(gateway.defaultAccountNumber);
    setAccountDetails(gateway.defaultAccountDetails);
  };

  const handleQuickPercentage = (ratio: number) => {
    const calculated = Math.floor(availableBalanceYer * ratio);
    setRequestedAmount(calculated);
  };

  // الحسابات التلقائية الفورية
  const validAmount = Math.max(
    0,
    Math.min(requestedAmount || 0, availableBalanceYer)
  );
  const transferFee = validAmount > 0 ? selectedGateway.feeYer : 0;
  const remainingBalance = Math.max(0, availableBalanceYer - validAmount);
  const netTransferred = Math.max(0, validAmount - transferFee);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (validAmount <= transferFee) {
      alert('يرجى إدخال مبلغ سحب صالح أكبر من رسوم التحويل.');
      return;
    }

    const newRequest: PayoutRequest = {
      id: `#PAY-${Math.floor(406 + Math.random() * 90)}`,
      methodId: selectedGateway.id,
      methodName: selectedGateway.name,
      fullMethodName: selectedGateway.fullName,
      accountNumber,
      beneficiaryName: accountDetails,
      dateShort: '16/05/2024',
      createdAt: '2024-05-16 10:30 AM',
      requestedAmountYer: validAmount,
      transferFeeYer: transferFee,
      netTransferredYer: netTransferred,
      status: 'قيد المراجعة',
      beneficiaryStoreName: 'مركز العريفي لقطع الغيار',
      adminNotes:
        'تم استلام طلب السحب بنجاح وهو قيد المراجعة من الإدارة المالية.',
    };

    onSubmitPayout(newRequest);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* الخلفية المعتمة جزئياً (تُظهر الواجهة الخلفية بشكل خفيف واحترافي) */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#0A1128]/70 backdrop-blur-[2px] transition-opacity animate-in fade-in duration-200"
      />

      {/* حاوية النافذة المنبثقة */}
      <form
        onSubmit={handleConfirm}
        dir="rtl"
        className="relative z-10 w-full max-w-[660px] bg-white rounded-[24px] shadow-2xl border border-slate-200/80 p-6 space-y-5 animate-in zoom-in-95 duration-200 max-h-[92vh] overflow-y-auto no-scrollbar"
      >
        {/* 1. ترويسة المودال */}
        <div className="flex items-start justify-between border-b border-slate-100 pb-4">
          <div className="text-right">
            <h2 className="text-[20px] font-black text-[#0F172A]">
              إنشاء طلب سحب أرباح جديد
            </h2>
            <p className="text-[12px] font-bold text-slate-500 mt-1">
              سيتم مراجعة الطلب وتحويل المبلغ إلى حسابك البنكي أو محفظتك الإلكترونية المعتمدة
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* 2. البانر الكحلي للأرصدة */}
        <div className="bg-gradient-to-l from-[#071326] via-[#0B213F] to-[#071326] rounded-2xl p-4 text-white grid grid-cols-1 sm:grid-cols-12 items-center gap-4 shadow-sm">
          <div className="sm:col-span-7 text-right sm:border-l sm:border-slate-700/80 sm:pl-4">
            <p className="text-[11.5px] font-bold text-sky-300 mb-1">
              الرصيد المتاح للسحب الفوري (<span dir="ltr">balance_yer</span>):
            </p>
            <div className="flex items-baseline gap-2">
              <span
                className="text-[26px] font-black text-white leading-none"
                dir="ltr"
              >
                {availableBalanceYer.toLocaleString()}
              </span>
              <span className="text-[12.5px] font-black text-[#FBBF24]">
                ريال يمني
              </span>
            </div>
          </div>

          <div className="sm:col-span-5 text-right pr-2">
            <p className="text-[11px] font-bold text-slate-300 mb-1">
              الرصيد المعلق بالضمان (<span dir="ltr">held_balance</span>):
            </p>
            <p
              className="text-[17px] font-black text-[#FBBF24]"
              dir="ltr"
            >
              {heldBalanceYer.toLocaleString()} YER
            </p>
          </div>
        </div>

        {/* 3. اختيار بوابة وطريقة السحب */}
        <div>
          <label className="block text-[12.5px] font-black text-[#0F172A] mb-2.5">
            1. اختر بوابة وطريقة السحب (<span dir="ltr">payout_method</span>){' '}
            <span className="text-red-500">*</span>
          </label>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {gateways.map((gw) => {
              const isSelected = gw.id === selectedMethodId;
              return (
                <button
                  key={gw.id}
                  type="button"
                  onClick={() => handleSelectGateway(gw)}
                  className={`relative p-3 rounded-xl border text-right transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#EFF6FF]/90 border-2 border-[#0057FF] shadow-2xs'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1">
                    <span
                      className={`text-[12.5px] font-black ${
                        isSelected ? 'text-[#0057FF]' : 'text-[#0F172A]'
                      }`}
                    >
                      {gw.name}
                    </span>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-[#0057FF] shrink-0" />
                    )}
                  </div>
                  <span
                    className={`text-[10.5px] font-bold ${
                      isSelected ? 'text-[#0057FF]' : 'text-slate-500'
                    }`}
                  >
                    رسوم التحويل: {gw.feeYer.toLocaleString()} ريال
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. المبلغ المطلوب سحبه */}
        <div>
          <label className="block text-[12.5px] font-black text-[#0F172A] mb-2">
            2. المبلغ المطلوب سحبه (<span dir="ltr">requested_amount_yer</span>){' '}
            <span className="text-red-500">*</span>
          </label>

          <div className="border-2 border-[#0057FF] rounded-xl px-3.5 py-2 bg-white flex flex-wrap items-center justify-between gap-2">
            {/* حقل إدخال المبلغ (يمين) */}
            <div className="flex items-center gap-2 flex-1 min-w-[180px]">
              <input
                type="number"
                value={requestedAmount || ''}
                onChange={(e) => setRequestedAmount(Number(e.target.value))}
                max={availableBalanceYer}
                min={0}
                className="w-[150px] text-[20px] font-black text-[#0F172A] outline-none bg-transparent"
                dir="ltr"
              />
              <span className="text-[12px] font-bold text-slate-500">
                ريال يمني
              </span>
            </div>

            {/* أزرار النسب السريعة (يسار) */}
            <div className="flex items-center gap-1.5" dir="ltr">
              <button
                type="button"
                onClick={() => handleQuickPercentage(1)}
                className="px-3 py-1.5 rounded-lg bg-[#EFF6FF] hover:bg-blue-100 text-[#0057FF] border border-blue-200 text-[11px] font-black transition-colors cursor-pointer"
              >
                كامل الرصيد
              </button>
              <button
                type="button"
                onClick={() => handleQuickPercentage(0.5)}
                className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-black transition-colors cursor-pointer"
              >
                50%
              </button>
              <button
                type="button"
                onClick={() => handleQuickPercentage(0.25)}
                className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-black transition-colors cursor-pointer"
              >
                25%
              </button>
            </div>
          </div>
        </div>

        {/* 5. بيانات الحساب البنكي المستفيد */}
        <div>
          <label className="block text-[12.5px] font-black text-[#0F172A] mb-2">
            3. بيانات الحساب البنكي المستفيد (
            <span dir="ltr">account_number &amp; account_details</span>){' '}
            <span className="text-red-500">*</span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl px-3.5 py-2">
              <span className="block text-[10px] font-bold text-slate-500 mb-0.5">
                {selectedGateway.accountLabel}
              </span>
              <input
                type="text"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                className="w-full text-[13px] font-black text-[#0F172A] bg-transparent outline-none"
                dir="ltr"
                required
              />
            </div>

            <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl px-3.5 py-2">
              <span className="block text-[10px] font-bold text-slate-500 mb-0.5">
                اسم المستفيد المطابق للهوية (<span dir="ltr">account_details</span>)
              </span>
              <input
                type="text"
                value={accountDetails}
                onChange={(e) => setAccountDetails(e.target.value)}
                className="w-full text-[12.5px] font-black text-[#0F172A] bg-transparent outline-none"
                required
              />
            </div>
          </div>
        </div>

        {/* 6. ملخص العملية والحاسبة التلقائية للصافي */}
        <div className="bg-[#F8FAFC] border border-slate-200/90 rounded-2xl p-4 space-y-2.5">
          <h3 className="text-[13px] font-black text-[#0F172A] border-b border-slate-200/70 pb-2">
            ملخص العملية والحاسبة التلقائية للصافي
          </h3>

          <div className="flex items-center justify-between text-[12px]">
            <span className="font-bold text-slate-600">
              المبلغ المطلوب سحبه (<span dir="ltr">requested_amount_yer</span>):
            </span>
            <span className="font-black text-[#0F172A]" dir="ltr">
              {validAmount.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{' '}
              YER
            </span>
          </div>

          <div className="flex items-center justify-between text-[12px]">
            <span className="font-bold text-slate-600">
              رسوم التحويل عبر {selectedGateway.name} (
              <span dir="ltr">transfer_fee_yer</span>):
            </span>
            <span className="font-black text-[#DC2626]" dir="ltr">
              -{' '}
              {transferFee.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{' '}
              YER
            </span>
          </div>

          <div className="flex items-center justify-between text-[12px]">
            <span className="font-bold text-slate-600">
              الرصيد المتبقي في محفظتك بعد السحب (
              <span dir="ltr">balance_after_trx</span>):
            </span>
            <span className="font-black text-[#0057FF]" dir="ltr">
              {remainingBalance.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{' '}
              YER
            </span>
          </div>

          <div className="border-t border-dashed border-slate-300 pt-2.5">
            <div className="bg-[#E6F9F1] border border-emerald-300/80 rounded-xl py-2.5 px-4 flex items-center justify-between">
              <span className="text-[12.5px] font-black text-[#047857]">
                صافي المبلغ الذي سيُودع في حسابك (
                <span dir="ltr">net_transferred_yer</span>):
              </span>
              <span className="text-[17px] font-black text-[#059669]" dir="ltr">
                {netTransferred.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}{' '}
                YER
              </span>
            </div>
          </div>
        </div>

        {/* 7. أزرار التأكيد والإلغاء */}
        <div className="flex items-center gap-3 pt-1">
          <button
            type="submit"
            className="flex-[2.4] py-3.5 bg-[#059669] hover:bg-[#047857] text-white rounded-xl text-[14px] font-black transition-colors shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            <span>تأكيد وإرسال طلب سحب الأرباح</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3.5 bg-[#F1F5F9] hover:bg-slate-200 text-slate-700 border border-slate-200 rounded-xl text-[14px] font-black transition-colors cursor-pointer"
          >
            إلغاء
          </button>
        </div>
      </form>
    </div>
  );
};