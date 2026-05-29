'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const navLinks = [
  { label: 'Lavori', href: '#work' },
  { label: 'Chi Sono', href: '#about' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-background/80 backdrop-blur-2xl' :'bg-transparent'
        }`}
      >
        {/* Bottom border gradient */}
        <div
          className={`absolute bottom-0 left-0 right-0 h-px transition-opacity duration-500 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background: 'linear-gradient(90deg, transparent 0%, #7C3AED 30%, #A78BFA 50%, #7C3AED 70%, transparent 100%)',
          }}
        />

        <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group" aria-label="Nicolas Cristella home">
            {/* Glowing dot */}
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
            </span>
            {/* Sempre visibile sia su mobile che desktop */}
            <span className="font-display text-sm sm:text-base font-semibold text-foreground tracking-tight block group-hover:text-primary transition-colors duration-300">
              Nicolas Cristella
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks?.map((link) => (
              <a
                key={link?.href}
                href={link?.href}
                className="relative px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 tracking-wide group"
              >
                {link?.label}
                <span className="absolute bottom-0 left-4 right-4 h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </a>
            ))}
          </div>

          {/* Hamburger */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 rounded-sm hover:bg-white/5 transition-colors"
              aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
            >
              <span
                className={`block h-px bg-foreground transition-all duration-300 ${
                  menuOpen ? 'w-5 rotate-45 translate-y-[5px]' : 'w-5'
                }`}
              />
              <span
                className={`block w-5 h-px bg-foreground transition-all duration-300 ${
                  menuOpen ? 'opacity-0 scale-x-0' : ''
                }`}
              />
              <span
                className={`block h-px bg-foreground transition-all duration-300 ${
                  menuOpen ? 'w-5 -rotate-45 -translate-y-[5px]' : 'w-5'
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-background/97 backdrop-blur-2xl flex flex-col items-center justify-center gap-10 md:hidden transition-all duration-400 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={handleNavClick}
      >
        {/* Decorative glow */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)' }}
        />
        {navLinks?.map((link, i) => (
          <a
            key={link?.href}
            href={link?.href}
            onClick={handleNavClick}
            className="text-4xl font-display font-bold text-foreground hover:text-primary transition-colors duration-200 tracking-tight"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            {link?.label}
          </a>
        ))}
        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground font-mono tracking-widest uppercase">
          <span className="w-8 h-px bg-primary/50" />
          Nicolas Cristella
          <span className="w-8 h-px bg-primary/50" />
        </div>
      </div>
    </>
  );
}
