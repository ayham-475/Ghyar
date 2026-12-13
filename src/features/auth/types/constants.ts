export const YEMEN_CITIES = [
  { id: 1, name: 'صنعاء (أمانة العاصمة)' },
  { id: 2, name: 'عدن' },
  { id: 3, name: 'تعز' },
  { id: 4, name: 'الحديدة' },
  { id: 5, name: 'إب' },
  { id: 6, name: 'المكلا (حضرموت)' },
  { id: 7, name: 'مأرب' },
  { id: 8, name: 'ذمار' },
] as const;

export const WORKSHOP_SPECIALTIES = [
  {
    id: 'general_mechanics',
    title: 'ميكانيكا عامة ومحركات',
    desc: 'توضيب محركات، صيانة دورية، وأنظمة نقل الحركة',
  },
  {
    id: 'auto_electrical',
    title: 'كهرباء وبرمجة كمبيوتر',
    desc: 'فحص كمبيوتر، ضفائر، حساسات، وأنظمة إشعال',
  },
  {
    id: 'body_and_paint',
    title: 'سمكرة ودهان وهياكل',
    desc: 'إصلاح حوادث، قطع بودي خارجية، وطلاء حراري',
  },
  {
    id: 'suspension_brakes',
    title: 'عفشة ونظام تعليق وفرامل',
    desc: 'مساعدات، مقصات، أذرعة، وأنظمة ABS',
  },
  {
    id: 'ac_cooling',
    title: 'تكييف وأنظمة تبريد',
    desc: 'كمبروسرات، رديترات، وشحن فريون',
  },
  {
    id: 'comprehensive_center',
    title: 'مركز صيانة متكامل',
    desc: 'يضم جميع أقسام الميكانيكا والكهرباء والسمكرة',
  },
] as const; 