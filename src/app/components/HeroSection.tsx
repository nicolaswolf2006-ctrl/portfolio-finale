'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = heroRef.current?.querySelectorAll('.animate-in-blur');
    if (!els) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    els.forEach((el, i) => {
      const t = setTimeout(() => {
        el.classList.add('running');
      }, i * 150);
      timers.push(t);
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-6 overflow-hidden">

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-center gap-12 lg:gap-20">
          {/* Left: Text */}
          <div className="lg:w-3/5 space-y-6">
            {/* Name above title */}
            <p className="animate-in-blur text-sm font-mono text-primary uppercase tracking-[0.25em]">
              Nicolas Cristella
            </p>
            {/* Headline */}
            <h1 className="animate-in-blur font-display font-black text-hero-xl leading-[0.92] tracking-tighter text-foreground overflow-visible pb-2">
              Junior Graphic{' '}
              <span 
                className="text-gradient-primary italic pr-4" 
                style={{ display: 'inline', paddingBottom: '15px', paddingTop: '10px' }}
              >
                Designer
              </span>
              <br />
              <span className="text-white pr-4 inline-block">& Videomaker</span>
            </h1>

            {/* Sub */}
            {/* Didascalia aggiornata e personalizzata */}
            <p className="animate-in-blur text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              Creo soluzioni visive e contenuti multimediali che rendono i brand indimenticabili.
            </p>

            {/* CTAs */}
            <div className="animate-in-blur flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 text-sm font-semibold tracking-wide hover:bg-accent transition-colors duration-300"
                style={{ borderRadius: '2px' }}>
                Guarda i Lavori
                <Icon name="ArrowRightIcon" size= {16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 border border-border text-foreground px-7 py-3.5 text-sm font-medium hover:border-primary/50 transition-colors duration-300"
                style={{ borderRadius: '2px' }}>
                Chi Sono
              </a>
            </div>
          </div>

          {/* Right: Personal Photo */}
          <div className="lg:w-2/5 w-full max-w-sm lg:max-w-none animate-in-blur">
            <div
              className="relative overflow-hidden bg-card border border-border"
              style={{ borderRadius: '4px' }}>
              <div className="relative aspect-[3/4] overflow-hidden">
                <AppImage
                  src="/images/hero-photo.jpg"
                  alt="Ritratto di Nicolas Cristella"
                  fill
                  className="object-cover object-[center_15%] work-card-img"
                  priority />
                
                {/* Sfocatura nera protettiva dal basso */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
                
                {/* Testi allineati a sinistra con items-baseline per stare sulla stessa linea orizzontale */}
                <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-baseline gap-x-2 text-sm font-medium">
                  <span className="text-white font-display font-bold text-base leading-none">Open to Work</span>
                  <span className="text-white/40 font-mono text-xs self-center">•</span>
                  <span className="text-primary font-mono text-xs uppercase tracking-widest leading-none">Mantova, Italia</span>
                </div>
              </div>
              {/* Glow edge */}
              <div
                className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
                aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
