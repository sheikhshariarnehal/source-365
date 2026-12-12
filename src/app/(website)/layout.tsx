import SmoothScrollProvider from '@/components/shared/SmoothScroll';
import { ThemeProvider } from '@/components/shared/ThemeProvider';
import Footer from '@/components/shared/footer/Footer';
import Navbar from '@/components/shared/navbar/Navbar';
import WhatsAppWidget from '@/components/shared/WhatsAppWidget';
import SiteTracking from '@/components/tracking/SiteTracking';
import { ReactNode, Suspense } from 'react';
import './globals.css';

export default function WebsiteLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <Suspense fallback={null}>
        <SiteTracking />
      </Suspense>
      <Suspense fallback={null}>
        <SmoothScrollProvider>
          <Navbar />
          {children}
          <Footer />
          <WhatsAppWidget />
        </SmoothScrollProvider>
      </Suspense>
    </ThemeProvider>
  );
}
