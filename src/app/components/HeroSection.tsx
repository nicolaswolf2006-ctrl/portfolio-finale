'use client';

import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export default function HeroSection() {
  const { t, i18n } = useTranslation();
  const heroRef = useRef<HTMLElement>(null);
  const [, setForceUpdate] = React.useState({});

  useEffect(() => {
    const handleLanguageChanged = () => setForceUpdate({});
    i18n.on('languageChanged', handleLanguageChanged);
    return () => {
      i18n.off('languageChanged', handleLanguageChanged);
    };
  }, [i18n]);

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
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-6 overflow-hidden"
    >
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
              {t('hero.titlePrefix', 'Graphic')}{' '}
              <span 
                className="text-gradient-primary italic pr-4" 
                style={{ display: 'inline', paddingBottom: '15px', paddingTop: '10px' }}
              >
                {t('hero.titleHighlight', 'Designer')}
              </span>
              <br />
              <span className="text-white pr-4 inline-block">
                {t('hero.titleSuffix', '& Videomaker')}
              </span>
            </h1>

            {/* Sub description */}
            <p className="animate-in-blur text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              {t('hero.description', 'Creo soluzioni visive e contenuti multimediali che rendono i brand indimenticabili.')}
            </p>

            {/* CTAs */}
            <div className="animate-in-blur flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 text-sm font-semibold tracking-wide hover:bg-accent transition-colors duration-300"
                style={{ borderRadius: '2px' }}
              >
                {t('hero.ctaWork', 'Guarda i Lavori')}
                <Icon name="ArrowRightIcon" size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 border border-border text-foreground px-7 py-3.5 text-sm font-medium hover:border-primary/50 transition-colors duration-300"
                style={{ borderRadius: '2px' }}
              >
                {t('hero.ctaAbout', 'Chi Sono')}
              </a>
            </div>
          </div>

          {/* Right: Personal Photo */}
          <div className="lg:w-2/5 w-full max-w-sm lg:max-w-none animate-in-blur">
            <div
              className="relative overflow-hidden bg-card border border-border"
              style={{ borderRadius: '4px' }}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <AppImage
                  src="/images/hero-photo.jpg"
                  alt="Ritratto di Nicolas Cristella"
                  fill
                  className="object-cover object-[center_15%] work-card-img"
                  priority
                />
                
                {/* Sfocatura nera protettiva dal basso */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
                
                
              </div>

              {/* Glow edge */}
              <div
                className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}