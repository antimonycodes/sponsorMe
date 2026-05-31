import type { ReactNode } from 'react';
import { Navbar } from '@/features/landing/Navbar';
import { Footer } from '@/features/landing/Footer';

interface LandingLayoutProps {
  children: ReactNode;
}

export function LandingLayout({ children }: LandingLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-bacground">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
