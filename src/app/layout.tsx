import type { Metadata } from 'next';
import './globals.css';
import { AppProviders } from '../Hooks/UseContext/AppProviders';
import { ReduxProvider } from '../store/ReduxProvider';
export const metadata: Metadata = {

  title: 'غِـيَـار',
  description: 'قطع غيار أصلية ومضمونة من أفضل المتاجر المعتمدة',
  
  // metadataBase:"/public/شعار غيار.jfif"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <AppProviders>
          <ReduxProvider>
          {children}
          </ReduxProvider>
        </AppProviders>
      </body>
    </html>
  );
}