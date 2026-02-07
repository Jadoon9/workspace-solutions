import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
});

export const metadata = {
  title: 'Vantage Workspace Solutions - Elevating Your Business Environment',
  description: 'Premium workspace solutions designed to inspire productivity, foster collaboration, and elevate your corporate environment.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
