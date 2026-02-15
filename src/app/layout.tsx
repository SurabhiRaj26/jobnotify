import type { Metadata } from 'next';
import React from 'react';
import '../styles/design-system.css';

export const metadata: Metadata = {
  title: 'KodNest Premium Build System',
  description: 'Design system for serious B2C products',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
