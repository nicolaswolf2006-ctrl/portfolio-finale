import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-border py-10 relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Logo + brand */}
        <Link href="/" className="flex items-center gap-2">
          <AppLogo size={28} />
          <span className="font-display text-base font-semibold text-foreground">
            Nicolas Cristella
          </span>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <a href="#work" className="hover:text-foreground transition-colors">Lavori</a>
          <a href="#about" className="hover:text-foreground transition-colors">Chi Sono</a>
        </div>

        {/* Copyright */}
        <p className="text-sm text-muted-foreground">
          © 2026 Nicolas Cristella · Graphic Designer
        </p>
      </div>
    </footer>
  );
}