import type { Metadata } from 'next';
import './globals.css';
// import { AppProviders } from '../Hooks/UseContext/AppProviders';

export const metadata: Metadata = {
  title: 'غِـيَـار | منصة قطع غيار السيارات في اليمن',
  description: 'قطع غيار أصلية ومضمونة من أفضل المتاجر المعتمدة',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        {/* <AppProviders> */}
          {children}
        {/* </AppProviders> */}
      </body>
    </html>
  );
}