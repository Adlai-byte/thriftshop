import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'THRIFTSHOP | Urban Streetwear',
  description: 'Premium thrift finds for the urban culture. Shirts, caps, shorts, and more.',
  keywords: ['thrift', 'streetwear', 'urban', 'fashion', 'shirts', 'caps', 'shorts'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-deep-black text-white antialiased">
        <div className="grain" />
        {children}
      </body>
    </html>
  );
}
