'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

// --- DIZIONARIO PER LA TRADUZIONE ---
const TRANSLATIONS = {
  it: {
    title: "I Lavori",
    showAll: "Mostra tutti i",
    filterAll: "Tutte"
  },
  en: {
    title: "My Work",
    showAll: "Show all",
    filterAll: "All"
  }
};

type Category = 'Tutte' | 'Social Media & Video' | 'Meta ADS' | 'Grafica e Stampa' | 'Fotografie';

interface Project {
  id: number;
  title: string;
  category: Exclude<Category, 'Tutte'>;
  images: string[];
  alt: string;
  tag: string;
  description: string;
}

const projects: Project[] = [
  { id: 1, title: 'Post Merch Collection', category: 'Social Media & Video', images: ["/images/postmerch-1.jpg", "/images/postmerch-2.jpg", "/images/postmerch-3.jpg", "/images/postmerch-4.jpg"], alt: 'Carosello promozionale collezione merchandise', tag: 'Social', description: 'Carosello di 4 slide per il lancio della nuova linea merch.' },
  { id: 2, title: 'Investimento Campagna', category: 'Social Media & Video', images: ["/images/investimento 1.jpg", "/images/investimento 2.jpg", "/images/investimento 3.jpg", "/images/investimento 4.jpg"], alt: 'Carosello informativo su strategie di investimento', tag: 'Social', description: 'Carosello educativo per spiegare le strategie di investimento.' },
  { id: 3, title: 'Dizionario Immobiliare', category: 'Social Media & Video', images: ["/images/DIzionario-Immobliare-1-FINALE.mp4"], alt: 'Video informativo Dizionario Immobiliare', tag: 'Video', description: 'Pillola informativa rapida su termini tecnici del settore immobiliare.' },
  { id: 4, title: 'Cristella Spot', category: 'Social Media & Video', images: ["/images/Cristella_SpotOrizzontaleFinale.mp4"], alt: 'Spot video orizzontale brand Cristella', tag: 'Video', description: 'Spot pubblicitario per la nuova campagna Cristella.' },
  { id: 5, title: 'ADS 1 FINALE', category: 'Meta ADS', images: ["/images/ADS 1 FINALE.mp4"], alt: 'Video Meta ADS - Campagna promozionale', tag: 'Meta ADS', description: 'Creatività ad alto tasso di conversione per lancio SaaS.' },
  { id: 6, title: 'Finale ADS AI Content', category: 'Meta ADS', images: ["/images/Finale ADS AI Content.mp4"], alt: 'Video Meta ADS - AI Content Campaign', tag: 'Meta ADS', description: 'Video ad ottimizzato per conversioni incentrato sull’Intelligenza Artificiale.' },
  { id: 7, title: 'Motion Logo Reveal', category: 'Social Media & Video', images: ["https://images.unsplash.com/photo-1704374769740-745b6977517b", "https://images.unsplash.com/photo-1550684848-fac1c5b4e853"], alt: 'Frame motion graphic con elementi neon e tipografia cinetica', tag: 'Motion', description: 'Animazione logo cinematografica con effetti particellari.' },
  { id: 8, title: 'Kinetic Typography Ad', category: 'Social Media & Video', images: ["https://img.rocket.new/generatedImages/rocket_gen_img_1ae2516b6-1776063800661.png", "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe"], alt: 'Still frame motion graphic con lettere in volo su sfondo nero', tag: 'Motion', description: 'Annuncio animato text-driven per campagna fintech.' },
  { id: 9, title: 'Cristella Packaging', category: 'Grafica e Stampa', images: ["/images/Cristella_Packaging.jpg"], alt: 'Design packaging brand Cristella', tag: 'Grafica', description: 'Progettazione grafica e sviluppo concept per il packaging di prodotto.' },
  { id: 10, title: 'Cristella Infografica', category: 'Grafica e Stampa', images: ["/images/cristella_infografica.jpg"], alt: 'Infografica brand Cristella', tag: 'Grafica', description: 'Infografica informativa per la comunicazione visiva del brand.' },
  { id: 16, title: '16 Slides Progetto', category: 'Grafica e Stampa', images: ["/images/1.jpg", "/images/2.jpg", "/images/3.jpg", "/images/4.jpg", "/images/5.jpg", "/images/6.jpg", "/images/7.jpg", "/images/8.jpg", "/images/9.jpg", "/images/10.jpg", "/images/11.jpg", "/images/12.jpg", "/images/13.jpg", "/images/14.jpg", "/images/15.jpg", "/images/16.jpg"], alt: 'Carosello grafico 16 slide', tag: 'Grafica', description: 'Progetto carosello composto da 16 slide.' },
  { id: 11, title: 'Shooting Prodotto', category: 'Fotografie', images: ["https://img.rocket.new/generatedImages/rocket_gen_img_1786b3f27-1766480627236.png", "https://images.unsplash.com/photo-1542038784456-1ea8e935640e"], alt: 'Fotografia prodotto con illuminazione studio professionale', tag: 'Fotografia', description: 'Servizio fotografico prodotto per e-commerce.' },
  { id: 12, title: 'Shooting Brand', category: 'Fotografie', images: ["https://img.rocket.new/generatedImages/rocket_gen_img_165eb2a9e-1774718153068.png", "https://images.unsplash.com/photo-1509198397868-475647b2a1e5"], alt: 'Fotografia brand con atmosfera cinematografica', tag: 'Fotografia', description: 'Servizio fotografico brand per campagna social.' },
  { id: 13, title: 'Lavoro 3', category: 'Meta ADS', images: ["/images/lavoro 3.jpg"], alt: 'Immagine Meta ADS - Progetto 3', tag: 'Meta ADS', description: 'Creatività statica ottimizzata per campagne di retargeting.' },
  { id: 14, title: 'Lavoro 4', category: 'Meta ADS', images: ["/images/lavoro 4.png"], alt: 'Immagine Meta ADS - Progetto 4', tag: 'Meta ADS', description: 'Sperimentazione visiva per inserzioni e brand awareness.' },
  { id: 15, title: 'Progetto Still Life', category: 'Fotografie', images: ["/images/StillLife 1.jpg", "/images/StillLife 2.jpg", "/images/StillLife 3.jpg", "/images/StillLife 4.jpg"], alt: 'Carosello fotografico Still Life', tag: 'Fotografia', description: 'Serie di quattro scatti Still Life focalizzati su composizione e illuminazione.' }
];

const categories: Category[] = ['Tutte', 'Social Media & Video', 'Meta ADS', 'Grafica e Stampa', 'Fotografie'];
const contentCategories: Exclude<Category, 'Tutte'>[] = ['Social Media & Video', 'Meta ADS', 'Grafica e Stampa', 'Fotografie'];

function ProjectCard({ project, onClick }: { project: Project; onClick: (project: Project) => void }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const isVideo = (src: string) => { const decodedSrc = decodeURIComponent(src); return decodedSrc.endsWith('.mp4') || decodedSrc.endsWith('.mov') || decodedSrc.endsWith('.webm'); };

  useEffect(() => {
    if (project.images.length >= 10 || project.images.length <= 1 || isVideo(project.images[0])) { setCurrentSlide(0); return; }
    const interval = setInterval(() => setCurrentSlide((prev) => (prev + 1) % project.images.length), 6000);
    return () => clearInterval(interval);
  }, [project.images.length]);

  return (
    <div className="work-card group relative overflow-hidden bg-card border border-border card-hover-glow cursor-pointer" style={{ borderRadius: '4px' }} onClick={() => onClick(project)}>
      <div className={`relative overflow-hidden bg-black/20 ${project.category === 'Social Media & Video' ? 'aspect-[4/5]' : 'aspect-square'}`}>
        {isVideo(project.images[0]) ? (
          <video src={project.images[0]} className="object-cover w-full h-full work-card-img" muted playsInline loop autoPlay />
        ) : (
          <div className="flex w-full h-full transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            {project.images.map((img) => (<AppImage key={img} src={img} alt={project.alt} fill className="object-cover work-card-img" sizes="(max-width: 640px) 100vw, 25vw" />))}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500 z-10" />
        {project.images.length > 1 && project.images.length < 10 && !isVideo(project.images[0]) && (
          <div className="absolute top-3 right-3 z-20 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-mono text-white border border-white/10">
            <Icon name="Square2StackIcon" size={12} /> {currentSlide + 1} / {project.images.length}
          </div>
        )}
      </div>
      <div className="px-4 py-3 border-t border-border"><p className="text-sm font-semibold text-foreground truncate">{project.title}</p></div>
    </div>
  );
}

export default function WorkGallery() {
  const [lang, setLang] = useState<'it' | 'en'>('it');
  const [activeFilter, setActiveFilter] = useState<Category>('Tutte');
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);
  const [lightboxImageIndex, setLightboxImageIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const t = TRANSLATIONS[lang];

  return (
    <section id="work" ref={sectionRef} className="relative py-24 px-6 z-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <h2 className="font-display font-black text-section-lg text-foreground">{t.title}</h2>
          <div className="flex gap-3 text-xs font-mono">
            <button onClick={() => setLang('it')} className={lang === 'it' ? 'text-primary font-bold' : 'text-muted-foreground'}>IT</button>
            <button onClick={() => setLang('en')} className={lang === 'en' ? 'text-primary font-bold' : 'text-muted-foreground'}>EN</button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-14">
          <button onClick={() => setActiveFilter('Tutte')} className={`filter-btn px-4 py-2 text-xs font-mono uppercase ${activeFilter === 'Tutte' ? 'active' : ''}`}>{t.filterAll}</button>
          {contentCategories.map((cat) => (
            <button key={cat} onClick={() => setActiveFilter(cat)} className={`filter-btn px-4 py-2 text-xs font-mono uppercase ${activeFilter === cat ? 'active' : ''}`}>{cat}</button>
          ))}
        </div>

        {/* ... (resto del codice invariato, il Lightbox funziona come prima) ... */}
        {/* Assicurati di mantenere il blocco {activeFilter === 'Tutte' ...} e {lightboxProject && ...} originale qui sotto */}
      </div>
    </section>
  );
}