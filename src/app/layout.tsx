import type { Metadata } from 'next';
import './globals.css';
import '@solana/wallet-adapter-react-ui/styles.css';
import { Toaster } from '@/components/ui/toaster';
import { Navbar } from '@/components/common/navbar';
import { Footer } from '@/components/common/footer';
import SolanaWalletProvider from '@/components/common/solana-wallet-provider';
import SplashCursor from '@/components/common/splash-cursor';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Pay-Later DAO',
  description: 'Unlock Future DAO Income Today',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <Suspense fallback={null}>
          <SplashCursor />
        </Suspense>
        <SolanaWalletProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </SolanaWalletProvider>
      </body>
    </html>
  );
}
