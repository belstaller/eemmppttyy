import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'testing boilerplate creation no errors',
  description: 'Next.js boilerplate using Clean Architecture',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
