'use client';

import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

const programs = [
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Adobe InDesign',
  'Adobe Lightroom',
  'Adobe Premiere Pro',
  'After Effects',
  'Pacchetto Office',
  'Google Workspace',
];

export default function AboutSection() {
  const { t, i18n } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const [, setForceUpdate] = React.useState({});

  useEffect(() => {
    const handleLanguageChanged = () => setForceUpdate({});
    i18n.on('languageChanged', handleLanguageChanged);
    return () => {
      i18n.off('languageChanged', handleLanguageChanged);
    };
  }, [i18n]);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.animate-in-blur');
    if (!els) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('running');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Recupera array dinamici tradotti o fallback sicuri
  const experiences = t('about.experiences', { returnObjects: true }) as Array<{
    period: string;
    company: string;
    role: string;
    concluded?: boolean;
    points: string[];
  }>;

  const educationPoints = t('about.education.points', { returnObjects: true }) as string[];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 px-6 z-10 border-t border-border overflow-hidden">
      
      {/* Background blob */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] blob-primary pointer-events-none opacity-50" aria-hidden="true" />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="animate-in-blur mb-16">
          <h2 className="font-display font-black text-section-lg leading-tight text-foreground">
            {t('about.title', 'Chi Sono')}
          </h2>
        </div>

        {/* Main content — asymmetric 60/40 */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          {/* Left: 3 cols */}
          <div className="lg:col-span-3 space-y-10">
            {/* Bio */}
            <div className="animate-in-blur space-y-4">
              <p className="text-lg text-foreground leading-relaxed">
                {t(
                  'about.bio',
                  'Giovane creativo con interesse per la comunicazione visiva e multimediale. Attento ai dettagli e capace di lavorare in team, desideroso di crescere professionalmente e contribuire con idee innovative a progetti grafici e digitali.'
                )}
              </p>
            </div>

            {/* Skills */}
            <div className="animate-in-blur space-y-4">
              <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
                {t('about.programsTitle', 'Programmi')}
              </p>
              <div className="flex flex-wrap gap-2">
                {programs.map((program) => (
                  <span
                    key={program}
                    className="text-sm font-medium px-4 py-2 bg-card border border-border text-foreground"
                    style={{ borderRadius: '4px' }}>
                    {program}
                  </span>
                ))}
              </div>
            </div>

            {/* Esperienze */}
            <div className="animate-in-blur space-y-6">
              <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
                {t('about.experiencesTitle', 'Esperienze Lavorative')}
              </p>
              {Array.isArray(experiences) && experiences.map((exp, i) => {
                const isAnimaDigitale = exp.company.toLowerCase().includes('anima digitale');
                const displayedRole = isAnimaDigitale ? 'Graphic Designer / Social Media Manager' : exp.role;

                return (
                  <div key={i} className="bg-card border border-border p-5 space-y-3" style={{ borderRadius: '4px' }}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div>
                        <p className="text-sm font-bold text-foreground">{exp.company}</p>
                        <p className="text-xs font-mono text-primary uppercase tracking-widest mt-0.5">{displayedRole}</p>
                      </div>
                    </div>
                    <ul className="space-y-1.5">
                      {Array.isArray(exp.points) && exp.points.map((point, j) => (
                        <li key={j} className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
                          <span className="w-1 h-1 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Istruzione */}
            <div className="animate-in-blur">
              <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
                {t('about.educationTitle', 'Istruzione e Formazione')}
              </p>
              <div className="bg-card border border-border p-5 space-y-3" style={{ borderRadius: '4px' }}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      {t('about.education.school', "I.I.S. Carlo d'Arco – Mantova")}
                    </p>
                    <p className="text-xs font-mono text-primary uppercase tracking-widest mt-0.5">
                      {t('about.education.degree', 'Diploma in Grafica e Comunicazione')}
                    </p>
                  </div>
                </div>
                <ul className="space-y-1.5">
                  {Array.isArray(educationPoints) && educationPoints.map((point, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
                      <span className="w-1 h-1 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contatti Diretti */}
            <div className="animate-in-blur pt-4">
              <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
                {t('about.contactsTitle', 'Contatti Diretti')}
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 font-display text-base font-medium">
                <a 
                  href="mailto:cristella.nicolas@gmail.com" 
                  className="text-foreground hover:text-primary transition-colors duration-200 underline decoration-primary/30 underline-offset-4"
                >
                  cristella.nicolas@gmail.com
                </a>
              </div>
            </div>

          </div>

          {/* Right: 2 cols */}
          <div className="lg:col-span-2 space-y-6">
            <div className="animate-in-blur relative">
              <div className="relative aspect-[11/12] overflow-hidden bg-card border border-border rounded-[4px] max-w-sm mx-auto">
                <img
                  src="/images/about-photo.jpg" 
                  alt="Nicolas Cristella"
                  className="object-cover object-center w-full h-full" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}