import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import WorkGallery from '@/app/components/WorkGallery';
import AboutSection from '@/app/components/AboutSection';

export default function HomePage() {
  return (
    <main className="relative overflow-x-hidden bg-background">
      {/* Noise texture overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      <Header />
      <HeroSection />
      <WorkGallery />
      <AboutSection />
      <Footer />
    </main>
  );
}
