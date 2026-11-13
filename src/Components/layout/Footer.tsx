// import React from 'react';
// import { 
//   Mail, 
//   Phone, 
//   MapPin, 
//   Settings, 
//   Facebook, 
//   Twitter, 
//   Instagram, 
//   Linkedin 
// } from 'lucide-react';

// export const Footer = () => {
//   // مصفوفة ديناميكية لأيقونات التواصل الاجتماعي
//   const socialLinks = [
//     { name: 'facebook', Icon: Facebook, url: '#' },
//     { name: 'twitter', Icon: Twitter, url: '#' },
//     { name: 'instagram', Icon: Instagram, url: '#' },
//     { name: 'linkedin', Icon: Linkedin, url: '#' },
//   ];

//   return (
//     <footer className="bg-[#0B132B] text-slate-300 pt-16 pb-8 border-t-[6px] border-blue-600" dir="rtl">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

//         {/* شبكة الروابط */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 border-b border-slate-800 pb-12">
          
//           {/* العمود الأول: العلامة التجارية */}
//           <div className="lg:col-span-2">
//             <div className="flex items-center gap-3 mb-6">
//               <Settings className="text-amber-500" size={36} />
//               <h2 className="text-4xl font-black text-white">غِيَار</h2>
//             </div>
//             <p className="text-slate-400 leading-relaxed mb-6 max-w-sm">
//               المنصة الأولى والأكبر في اليمن المتخصصة في قطاع غيار السيارات. نربط بين أفضل المتاجر والمستهلكين لتوفير قطع أصلية وتجربة آمنة.
//             </p>
            
//             {/* أيقونات التواصل الاجتماعي (محدثة لتعمل بشكل صحيح) */}
//             <div className="flex gap-3">
//               {socialLinks.map((social, i) => {
//                 const IconComponent = social.Icon;
//                 return (
//                   <a 
//                     key={i} 
//                     href={social.url} 
//                     className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors text-white group"
//                   >
//                     <span className="sr-only">{social.name}</span>
//                     <IconComponent size={18} className="group-hover:scale-110 transition-transform" />
//                   </a>
//                 );
//               })}
//             </div>
//           </div>

//           {/* روابط سريعة */}
//           <div>
//             <h3 className="text-white font-bold text-lg mb-6">روابط سريعة</h3>
//             <ul className="space-y-4">
//               {['تصفح المنتجات', 'الماركات المتوفرة', 'العروض الخاصة', 'تتبع حالة طلبي'].map((link, i) => (
//                 <li key={i}>
//                   <a href="#" className="text-slate-400 hover:text-amber-500 transition-colors flex items-center gap-2">
//                     <span className="text-xs text-blue-500">◀</span> {link}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* للتجار والشركاء */}
//           <div>
//             <h3 className="text-white font-bold text-lg mb-6">للتجار والشركاء</h3>
//             <ul className="space-y-4">
//               {['انضم إلينا كتاجر', 'تسجيل دخول التجار', 'سياسة العمولة والمبيعات', 'الأسئلة الشائعة للشركاء', 'طلبات الجملة والموردين'].map((link, i) => (
//                 <li key={i}>
//                   <a href="#" className="text-slate-400 hover:text-amber-500 transition-colors flex items-center gap-2">
//                     <span className="text-xs text-blue-500">◀</span> {link}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* خدمة العملاء */}
//           <div>
//             <h3 className="text-white font-bold text-lg mb-6">خدمة العملاء</h3>
//             <ul className="space-y-4 text-sm">
//               <li className="flex items-center gap-3 text-slate-400">
//                 <Phone size={18} className="text-amber-500" /> <span dir="ltr">+967 779 549 785</span>
//               </li>
//               <li className="flex items-center gap-3 text-slate-400">
//                 <Mail size={18} className="text-amber-500" /> info@ghyar-yemen.com
//               </li>
//               <li className="flex items-start gap-3 text-slate-400">
//                 <MapPin size={18} className="text-amber-500 flex-shrink-0 mt-1" /> صنعاء، شارع الستين - اليمن
//               </li>
//             </ul>
            
//             <div className="mt-6 flex gap-2">
//                {/* أزرار التطبيقات */}
//                <a href="#" className="bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-white py-2 px-3 rounded-lg border border-slate-700 transition-colors">
//                  App Store
//                </a>
//                <a href="#" className="bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-white py-2 px-3 rounded-lg border border-slate-700 transition-colors">
//                  Google Play
//                </a>
//             </div>
//           </div>

//         </div>

//         {/* الشريط السفلي */}
//         <div className="flex flex-col md:flex-row justify-between items-center pt-8 gap-6 text-sm">
//           <div className="text-slate-500 text-center md:text-right font-medium">
//             جميع الحقوق محفوظة لمنصة غِـيَـار (Ghyar). © 2026 صُنع بحب في اليمن.
//           </div>  
          
//           <div className="flex items-center gap-3 flex-wrap">
//             <span className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300 font-medium">الدفع عند الاستلام</span>
//             <span className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300 font-medium">محافظ إلكترونية</span>
//             <span className="text-slate-400 font-black tracking-widest text-lg italic">VISA</span>
//             <span className="text-slate-400 font-black tracking-widest text-lg italic">MC</span>
//           </div>
//         </div>

//       </div>
//     </footer>
//   );
// };