import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ThemeProvider from '@/components/ThemeProvider';
import { LanguageProvider } from '@/context/LanguageContext';
import ThemeSettings from '@/components/ThemeSettings';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'Software Developer Portfolio | Premium Engineering',
  description: 'Professional portfolio showcasing modern web development, scalable software engineering, and premium design.',
  openGraph: {
    title: 'Software Developer Portfolio',
    description: 'Professional portfolio showcasing modern web development.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} font-sans bg-background text-foreground min-h-screen flex flex-col transition-colors duration-300`}>
        <ThemeProvider>
          <LanguageProvider>
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
            <ThemeSettings />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
