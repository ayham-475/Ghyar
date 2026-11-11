'use client';

import React, { useState, useMemo } from 'react';
import {
  Search,
  ShieldCheck,
  Clock,
  Eye,
  CheckCircle2,
  Smartphone,
} from 'lucide-react';
import { CustomerPaymentReceipt } from '../types';

interface CustomerReceiptsTabProps {
  receipts: CustomerPaymentReceipt[];
  onPreviewReceipt: (receipt: CustomerPaymentReceipt) => void;
}

export const CustomerReceiptsTab = ({
  receipts,
  onPreviewReceipt,
}: CustomerReceiptsTabProps) => {
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [search, setSearch] = useState<string>('');

  const filteredReceipts = useMemo(() => {
    return receipts.filter((rcp) => {
      const matchesStatus =
        filterStatus === 'ALL' || rcp.escrowStatus === filterStatus;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        rcp.referenceNumber.toLowerCase().includes(q) ||
        rcp.orderId.toLowerCase().includes(q) ||
        rcp.customerName.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [receipts, filterStatus, search]);

  return (
    <div className="space-y-4 animate-in fade-in duration-300" dir="rtl">
      
      {/* شريط معلومات التحقق الآلي والضمان */}
      <div className="bg-gradient-to-l from-[#071739] to-[#0F2952] rounded-2xl p-4 text-white flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6 text-[#34D399]" />
          </div>
          <div>
            <h3 className="text-[14px] font-black text-white">
              نظام التحقق الآلي من الإيصالات وحماية الضمان (<span dir="ltr">auto_sms &amp; Escrow</span>)
            </h3>
            <p className="text-[11.5px] font-bold text-slate-300 mt-0.5">
              يتم مطابقة إشعارات سداد العملاء عبر (جوالي، الكريمي، ون كاش) آلياً، وتُحفظ في رصيد الضمان حتى تأكيد استلام القطعة.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-[12px] font-black">
          <div className="px-3.5 py-2 rounded-xl bg-white/10 border border-white/15">
            <span className="text-slate-300">إيصالات موثقة آلياً: </span>
            <span className="text-[#34D399]">15 إيصال</span>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-amber-500/20 border border-amber-400/30">
            <span className="text-amber-200">معلقة بالضمان: </span>
            <span className="text-amber-300">3 إيصالات (420,000 YER)</span>
          </div>
        </div>
      </div>

      {/* شريط الفلاتر والبحث */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'ALL', label: 'جميع الإيصالات (18)' },
            { id: 'تم الإفراج للمحفظة', label: 'تم الإفراج للمحفظة' },
            { id: 'معلق بالضمان (Escrow)', label: 'معلق بالضمان (Escrow)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterStatus(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-[12px] font-black transition-all cursor-pointer ${
                filterStatus === tab.id
                  ? 'bg-[#0057FF] text-white shadow-2xs'
                  : 'bg-[#F8FAFC] text-slate-600 hover:bg-slate-100 border border-slate-200/70'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative min-w-[260px] flex-1 max-w-[360px]">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث برقم إشعار البوابة (JWL/KRM) أو اسم العميل..."
            className="w-full h-10 pr-9 pl-4 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[12px] font-bold text-slate-700"
          />
          <Search className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
        </div>
      </div>

      {/* جدول إيصالات سداد العملاء */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto overflow-y-auto max-h-[460px] no-scrollbar">
          <table className="w-full text-right border-collapse min-w-[950px]">
            <thead className="bg-[#F8FAFC] sticky top-0 z-10 border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-5 text-[12px] font-extrabold text-slate-600">
                  رقم الإيصال والطلب
                </th>
                <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600">
                  العميل والبيان
                </th>
                <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                  بوابة الدفع والمرجع
                </th>
                <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                  آلية التحقق
                </th>
                <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                  مبلغ الإيصال
                </th>
                <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                  حالة التسوية والضمان
                </th>
                <th className="py-3.5 px-5 text-[12px] font-extrabold text-slate-600 text-center">
                  الإشعار المرفق
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredReceipts.map((rcp) => {
                const isHeld = rcp.escrowStatus === 'معلق بالضمان (Escrow)';
                return (
                  <tr
                    key={rcp.id}
                    className={`transition-colors hover:bg-slate-50/80 ${
                      isHeld ? 'bg-[#FFFBEB]/60' : 'bg-white'
                    }`}
                  >
                    <td className="py-3.5 px-5 align-middle">
                      <p className="text-[13px] font-black text-[#0F172A]" dir="ltr">
                        {rcp.id}
                      </p>
                      <p className="text-[11px] font-extrabold text-[#0057FF] mt-0.5" dir="ltr">
                        Order {rcp.orderId} • {rcp.trxId}
                      </p>
                    </td>

                    <td className="py-3.5 px-4 align-middle">
                      <p className="text-[13px] font-black text-[#0F172A]">
                        {rcp.customerName}
                      </p>
                      <p className="text-[11px] font-bold text-slate-500 mt-0.5 truncate max-w-[250px]">
                        {rcp.itemsSummary}
                      </p>
                    </td>

                    <td className="py-3.5 px-4 align-middle text-center">
                      <p className="text-[12px] font-black text-[#0F172A]">
                        {rcp.gatewayName}
                      </p>
                      <p className="text-[11px] font-extrabold text-[#0057FF] mt-0.5" dir="ltr">
                        {rcp.referenceNumber}
                      </p>
                    </td>

                    <td className="py-3.5 px-4 align-middle text-center">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#D1FAE5] text-[#059669] text-[11px] font-black">
                        <Smartphone className="w-3 h-3" />
                        <span>
                          {rcp.verificationMethod === 'auto_sms'
                            ? '✓ آلي (auto_sms)'
                            : '✓ مطابقة بنكية'}
                        </span>
                      </span>
                    </td>

                    <td className="py-3.5 px-4 align-middle text-center">
                      <span className="text-[14px] font-black text-[#0F172A]" dir="ltr">
                        {rcp.amountYer.toLocaleString()} YER
                      </span>
                    </td>

                    <td className="py-3.5 px-4 align-middle text-center">
                      {isHeld ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#FEF3C7] text-[#D97706] text-[11px] font-black">
                          <Clock className="w-3 h-3" />
                          <span>{rcp.escrowStatus}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#D1FAE5] text-[#059669] text-[11px] font-black">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>{rcp.escrowStatus}</span>
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-5 align-middle text-center">
                      <button
                        type="button"
                        onClick={() => onPreviewReceipt(rcp)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#EFF6FF] hover:bg-blue-100 text-[#0057FF] border border-blue-200 rounded-lg text-[11.5px] font-black transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>معاينة الإشعار</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};