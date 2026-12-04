import type { SessionStore, SessionWorkshop } from '../../../Hooks/UseContext/useAuthSession';
import type { AppRole } from '../permissions';

export type DemoRole = Exclude<AppRole, 'guest'>;

export interface DemoAccount {
  key: string;
  label: string;
  description: string;
  password: string;
  user: {
    id: string;
    phone: string;
    full_name: string;
    email: string;
    user_role: DemoRole;
    status: 'active';
    city: string;
    phone_verified_at: string;
    created_at: string;
    updated_at: string;
  };
  store: (SessionStore & Record<string, unknown>) | null;
  workshop: (SessionWorkshop & Record<string, unknown>) | null;
}

const NOW = '2026-12-01T00:00:00.000Z';
const DEMO_PASSWORD = '12345678';

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    key: 'customer',
    label: 'عميل',
    description: 'تصفح القطع وطلب التسعير والشراء',
    password: DEMO_PASSWORD,
    user: {
      id: 'demo-customer',
      phone: '771111111',
      full_name: 'عميل تجريبي',
      email: 'customer@demo.ghyar',
      user_role: 'customer',
      status: 'active',
      city: 'صنعاء (أمانة العاصمة)',
      phone_verified_at: NOW,
      created_at: NOW,
      updated_at: NOW,
    },
    store: null,
    workshop: null,
  },
  {
    key: 'seller',
    label: 'تاجر',
    description: 'لوحة المتجر والمخزون والطلبات',
    password: DEMO_PASSWORD,
    user: {
      id: 'demo-seller',
      phone: '773333333',
      full_name: 'تاجر تجريبي',
      email: 'seller@demo.ghyar',
      user_role: 'seller',
      status: 'active',
      city: 'صنعاء (أمانة العاصمة)',
      phone_verified_at: NOW,
      created_at: NOW,
      updated_at: NOW,
    },
    store: {
      id: 'demo-store',
      user_id: 'demo-seller',
      store_name: 'متجر غيار التجريبي',
      slug: 'ghyar-demo-store',
      status: 'active',
      trust_score: 5,
      is_store_verified: true,
    },
    workshop: null,
  },
  {
    key: 'workshop',
    label: 'ورشة',
    description: 'بوابة الورش وطلبات القطع بالجملة',
    password: DEMO_PASSWORD,
    user: {
      id: 'demo-workshop',
      phone: '778888888',
      full_name: 'ورشة تجريبية',
      email: 'workshop@demo.ghyar',
      user_role: 'workshop',
      status: 'active',
      city: 'صنعاء (أمانة العاصمة)',
      phone_verified_at: NOW,
      created_at: NOW,
      updated_at: NOW,
    },
    store: null,
    workshop: {
      id: 'demo-workshop-profile',
      user_id: 'demo-workshop',
      workshop_name: 'ورشة غيار التجريبية',
      status: 'active',
    },
  },
];

export function findDemoAccount(
  phone: string,
  password: string
): DemoAccount | undefined {
  const cleanPhone = phone.trim();
  return DEMO_ACCOUNTS.find(
    (account) =>
      account.user.phone === cleanPhone && account.password === password
  );
}

export function isDemoPhone(phone: string): boolean {
  const cleanPhone = phone.trim();
  return DEMO_ACCOUNTS.some((account) => account.user.phone === cleanPhone);
}
