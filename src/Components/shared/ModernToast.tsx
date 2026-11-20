// 'use client';

// import React from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   CheckCircle2,
//   AlertOctagon,
//   AlertTriangle,
//   Info,
//   X,
// } from 'lucide-react';
// import type { ToastItem, ToastType } from '../../context/ToastContext';

// interface ModernToastProps {
//   toasts: ToastItem[];
//   onDismiss: (id: string) => void;
// }

// const toastConfig: Record<
//   ToastType,
//   {
//     icon: React.ElementType;
//     bg: string;
//     iconColor: string;
//     barColor: string;
//     defaultTitle: string;
//   }
// > = {
//   success: {
//     icon: CheckCircle2,
//     bg: 'bg-emerald-950/95 border-emerald-500/40 text-emerald-100',
//     iconColor: 'text-emerald-400',
//     barColor: 'bg-emerald-500',
//     defaultTitle: 'تمت العملية بنجاح',
//   },
//   error: {
//     icon: AlertOctagon,
//     bg: 'bg-rose-950/95 border-rose-500/40 text-rose-100',
//     iconColor: 'text-rose-400',
//     barColor: 'bg-rose-500',
//     defaultTitle: 'حدث خطأ',
//   },
//   warning: {
//     icon: AlertTriangle,
//     bg: 'bg-amber-950/95 border-amber-500/40 text-amber-100',
//     iconColor: 'text-amber-400',
//     barColor: 'bg-amber-500',
//     defaultTitle: 'تنبيه',
//   },
//   info: {
//     icon: Info,
//     bg: 'bg-[#0A1128]/95 border-blue-500/40 text-blue-100',
//     iconColor: 'text-blue-400',
//     barColor: 'bg-blue-500',
//     defaultTitle: 'معلومة',
//   },
// };

// export default function ModernToast({
//   toasts = [],
//   onDismiss,
// }: ModernToastProps) {
//   return (
//     <div
//       dir="rtl"
//       role="status"
//       aria-live="polite"
//       className="fixed top-4 inset-x-3 mx-auto sm:mx-0 sm:top-auto sm:bottom-6 sm:left-6 sm:right-auto z-[9999] flex flex-col gap-2.5 max-w-sm w-auto sm:w-96 pointer-events-none"
//     >
//       <AnimatePresence mode="popLayout">
//         {toasts.map((t) => {
//           const cfg = toastConfig[t.type] || toastConfig.info;
//           const Icon = cfg.icon;

//           return (
//             <motion.div
//               layout
//               key={t.id}
//               initial={{ opacity: 0, y: -20, scale: 0.95 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               exit={{ opacity: 0, x: -40, scale: 0.92 }}
//               transition={{ duration: 0.22, ease: 'easeOut' }}
//               className={`relative overflow-hidden rounded-2xl border backdrop-blur-xl shadow-2xl p-3.5 sm:p-4 pointer-events-auto flex items-start gap-3 ${cfg.bg}`}
//             >
//               {/* أيقونة الحالة */}
//               <div className="shrink-0 mt-0.5">
//                 <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/10 shadow-inner">
//                   <Icon className={`w-5 h-5 ${cfg.iconColor}`} />
//                 </div>
//               </div>

//               {/* نص التنبيه */}
//               <div className="flex-1 min-w-0">
//                 <h4 className="font-black text-[13.5px] tracking-tight text-white">
//                   {t.title || cfg.defaultTitle}
//                 </h4>
//                 <p className="text-xs font-medium mt-0.5 text-white/85 leading-relaxed break-words">
//                   {t.message}
//                 </p>
//               </div>

//               {/* زر الإغلاق */}
//               <button
//                 type="button"
//                 onClick={() => onDismiss(t.id)}
//                 className="shrink-0 text-white/60 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
//                 aria-label="إغلاق التنبيه"
//               >
//                 <X className="w-4 h-4" />
//               </button>

//               {/* شريط التقدم الزمني */}
//               <motion.div
//                 initial={{ width: '100%' }}
//                 animate={{ width: '0%' }}
//                 transition={{
//                   duration: (t.duration || 4000) / 1000,
//                   ease: 'linear',
//                 }}
//                 className={`absolute bottom-0 right-0 left-0 h-1 ${cfg.barColor}`}
//               />
//             </motion.div>
//           );
//         })}
//       </AnimatePresence>
//     </div>
//   );
// }