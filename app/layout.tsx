import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Providers } from '@/components/providers';
import { AuthProvider } from '@/components/auth-provider';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { NoticeTicker } from '@/components/notice-ticker';
import { ScrollToTop } from '@/components/scroll-to-top';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://pacenrolympiad.edu.in'),
  title: 'PACE NR Olympiad School | Premier Education & Olympiad Coaching',
  description:
    'PACE NR Olympiad School - Excellence in education with specialized Olympiad coaching, smart classrooms, and holistic development. Admissions open for 2025-26.',
  keywords: [
    'PACE NR Olympiad',
    'Olympiad school',
    'best school in Delhi',
    'Olympiad coaching',
    'admissions 2025',
    'education excellence',
  ],
  openGraph: {
    title: 'PACE NR Olympiad School | Premier Education & Olympiad Coaching',
    description:
      'Excellence in education with specialized Olympiad coaching, smart classrooms, and holistic development.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <Providers>
          <AuthProvider>
            <div className="relative min-h-screen flex flex-col">
              <NoticeTicker />
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
              <WhatsAppButton />
              <ScrollToTop />
            </div>
            <Toaster richColors position="top-right" />
          </AuthProvider>
        </Providers>
      </body>
    </html>
  );
}
