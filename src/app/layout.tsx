/**
 * Root Layout Component
 * 
 * Wraps the entire application with authentication provider
 * and global styles. This is the main layout for Next.js App Router.
 */

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AuthProvider } from '@/lib/AuthProvider';
import '../../styles/globals.css';
import '../../styles/guardian-theme.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Reader Web - Guardian MedKit',
  description: 'Secure reading platform powered by Azure Entra External ID with Guardian MedKit protection',
  keywords: ['reading', 'books', 'digital library', 'guardian', 'secure'],
  icons: {
    icon: '/themes/guardian-medkit/favicon.png',
    apple: '/themes/guardian-medkit/favicon@2x.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
