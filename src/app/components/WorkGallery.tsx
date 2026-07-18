'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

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
  {
    id: 1,
    title: 'Post Merch Collection',
    category: 'Social Media & Video',
    images: [
      "/images/postmerch-1.jpg",
      "/images/postmerch-2.jpg",
      "/images/postmerch-3.jpg",
      "/images/postmerch-4.jpg"
    ],
    alt: 'Carosello promozionale collezione merchandise',
    tag: 'Social',
    description: 'Carosello di 4 slide per il lancio della nuova linea merch.'
  },
  {
    id: 2,
    title: 'Investimento Campagna',
    category: 'Social Media & Video',
    images: [
      "/images/investimento 1.jpg",
      "/images/investimento 2.jpg",
      "/images/investimento 3.jpg",
      "/images/investimento 4.jpg"
    ],
    alt: 'Carosello informativo su strategie di investimento',
    tag: 'Social',
    description: 'Carosello educativo per spiegare le strategie di investimento.'
  },
  {
    id: 3,
    title: 'Dizionario Immobiliare',
    category: 'Social Media & Video',
    images: ["/images/DIzionario-Immobliare-1-FINALE.mp4"],
    alt: 'Video informativo Dizionario Immobiliare',
    tag: 'Video',
    description: 'Pillola informativa rapida su termini tecnici del settore immobiliare.'
  },
  {
    id: 4,
    title: 'Cristella Spot',
    category: 'Social Media & Video',
    images: ["/images/Cristella_SpotOrizzontaleFinale.mp4"],
    alt: 'Spot video orizzontale brand Cristella',
    tag: 'Video',
    description: 'Spot pubblicitario per la nuova campagna Cristella.'
  },
  {
    id: 5,
    title: 'ADS 1 FINALE',
    category: 'Meta ADS',
    images: ["/images/ADS 1 FINALE.mp4"],
    alt: 'Video Meta ADS - Campagna promozionale',
    tag: 'Meta ADS',
    description: 'Creatività ad alto tasso di conversione per lancio SaaS.'
  },
  {
    id: 6,
    title: 'Finale ADS AI Content',
    category: 'Meta ADS',
    images: ["/images/Finale ADS AI Content.mp4"],
    alt: 'Video Meta ADS - AI Content Campaign',
    tag: 'Meta ADS',
    description: 'Video ad ottimizzato per conversioni incentrato sull’Intelligenza Artificiale.'
  },
  {
    id: 7,
    title: 'Motion Logo Reveal',
    category: 'Social Media & Video',
    images: [
      "https://images.unsplash.com/photo-1704374769740-745b6977517b",
      "https://images.unsplash.com/photo-1550684848-fac1c5b4e853"
    ],
    alt: 'Frame motion graphic con elementi neon e tipografia cinetica',
    tag: 'Motion',
    description: 'Animazione logo cinematografica con effetti particellari.'
  },
  {
    id: 8,
    title: 'Kinetic Typography Ad',
    category: 'Social Media & Video',
    images: [
      "https://img.rocket.new/generatedImages/rocket_gen_img_1ae2516b6-1776063800661.png",
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe"
    ],
    alt: 'Still frame motion graphic con lettere in volo su sfondo nero',
    tag: 'Motion',
    description: 'Annuncio animato text-driven per campagna fintech.'
  },
  {
    id: 9,
    title: 'Cristella Packaging',
    category: 'Grafica e Stampa',
    images: ["/images/Cristella_Packaging.jpg"],
    alt: 'Design packaging brand Cristella',
    tag: 'Grafica',
    description: 'Progettazione grafica e sviluppo concept per il packaging di prodotto.'
  },
  {
    id: 10,
    title: 'Cristella Infografica',
    category: 'Grafica e Stampa',
    images: ["/images/cristella_infografica.jpg"],
    alt: 'Infografica brand Cristella',
    tag: 'Grafica',
    description: 'Infografica informativa per la comunicazione visiva del brand.'
  },
  {
    id: 16,
    title: '16 Slides Progetto',
    category: 'Grafica e Stampa',
    images: [
      "/images/1.jpg", "/images/2.jpg", "/images/3.jpg", "/images/4.jpg", 
      "/images/5.jpg", "/images/6.jpg", "/images/7.jpg", "/images/8.jpg", 
      "/images/9.jpg", "/images/10.jpg", "/images/11.jpg", "/images/12.jpg", 
      "/images/13.jpg", "/images/14.jpg", "/images/15.jpg", "/images/16.jpg"
    ],
    alt: 'Carosello grafico 16 slide',
    tag: 'Grafica',
    description: 'Progetto carosello composto da 16 slide.'
  },
  {
    id: 11,
    title: 'Shooting Prodotto',
    category: 'Fotografie',
    images: [
      "https://img.rocket.new/generatedImages/rocket_gen_img_1786b3f27-1766480627236.png",
      "https://images.unsplash.com/photo-1542038784456-1ea8e935640e"
    ],
    alt: 'Fotografia prodotto con illuminazione studio professionale',
    tag: 'Fotografia',
    description: 'Servizio fotografico prodotto per e-commerce.'
  },
  {
    id: 12,
    title: 'Shooting Brand',
    category: 'Fotografie',
    images: [
      "https://img.rocket.new/generatedImages/rocket_gen_img_165eb2a9e-1774718153068.png",
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5"
    ],
    alt: 'Fotografia brand con atmosfera cinematografica',
    tag: 'Fotografia',
    description: 'Servizio fotografico brand per campagna social.'
  },
  {
    id: 13,
    title: 'Lavoro 3',
    category: 'Meta ADS',
    images: ["/images/lavoro 3.jpg"],
    alt: 'Immagine Meta ADS - Progetto 3',
    tag: 'Meta ADS',
    description: 'Creatività statica ottimizzata per campagne di retargeting.'
  },
  {
    id: 14,
    title: 'Lavoro 4',
    category: 'Meta ADS',
    images: ["/images/lavoro 4.png"],
    alt: 'Immagine Meta ADS - Progetto 4',
    tag: 'Meta ADS',
    description: 'Sperimentazione visiva per inserzioni e brand awareness.'
  },
  {
    id: 15,
    title: 'Progetto Still Life',
    category: 'Fotografie',
    images: [
      "/images/StillLife 1.jpg",
      "/images/StillLife 2.jpg",
      "/images/StillLife 3.jpg",
      "/images/StillLife 4.jpg"
    ],
    alt: 'Carosello fotografico Still Life',
    tag: 'Fotografia',
    description: 'Serie di quattro scatti Still Life focalizzati su composizione e illuminazione.'
  }
];

const categories: Category[] = ['Tutte', 'Social Media & Video', 'Meta ADS', 'Grafica e Stampa', 'Fotografie'];
const contentCategories: Exclude<Category, 'Tutte'>[] = ['Social Media & Video', 'Meta ADS', 'Grafica e Stampa', 'Fotografie'];

function ProjectCard({ project, onClick }: { project: Project; onClick: (project: Project) => void }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const isVideo = (src: string) => {
    const decodedSrc = decodeURIComponent(src);
    return decodedSrc.endsWith('.mp4') || decodedSrc.endsWith('.mov') || decodedSrc.endsWith('.webm');
  };

  const isVertical = project.category === 'Social Media & Video';
  const imageStyle = project.id === 9 ? { objectPosition: '40% center' } : {};

  // LOGICA: Blocca carosello se il numero di immagini è >= 10
  useEffect(() => {
    if (project.images.length >= 10 || project.images.length <= 1 || isVideo(project.images[0])) {
      setCurrentSlide(0);
      return;
    }
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % project.images.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [project.images.length]);

  return (
    <div
      className="work-card group relative overflow-hidden bg-card border border-border card-hover-glow cursor-pointer"
      style={{ borderRadius: '4px' }}
      onClick={() => onClick(project)}>
      <div className={`relative overflow-hidden bg-black/20 ${isVertical ? 'aspect-[4/5]' : 'aspect-square'}`}>
        {isVideo(project.images[0]) ? (
          <video src={project.images[0]} className="object-cover w-full h-full work-card-img" muted playsInline loop autoPlay />
        ) : (
          <div className="flex w-full h-full transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            {project.images.map((img) => (
              <div key={img} className="relative w-full h-full flex-shrink-0">
                <AppImage 
                    src={img} 
                    alt={project.alt} 
                    fill 
                    className="object-cover work-card-img" 
                    style={imageStyle} 
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" 
                />
              </div>
            ))}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500 z-10" />
        
        {/* Mostra il contatore solo se è un carosello che gira (meno di 10 slide) */}
        {project.images.length > 1 && project.images.length < 10 && !isVideo(project.images[0]) && (
          <div className="absolute top-3 right-3 z-20 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-mono text-white flex items-center gap-1 border border-white/10" style={{ borderRadius: '2px' }}>
            <Icon name="Square2StackIcon" size={12} />
            <span>{currentSlide + 1} / {project.images.length}</span>
          </div>
        )}
        
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
          <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center">
            <Icon name="MagnifyingGlassPlusIcon" size={20} className="text-white" />
          </div>
        </div>
      </div>
      <div className="px-4 py-3 flex items-center justify-between border-t border-border relative z-10">
        <div className="overflow-hidden pr-2">
          <p className="text-sm font-semibold text-foreground truncate">{project.title}</p>
          <p className="text-xs text-muted-foreground mt-0.5 truncate">{project.description}</p>
        </div>
        <Icon name="ArrowUpRightIcon" size={16} className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
      </div>
    </div>
  );
}

export default function WorkGallery() {
  const [activeFilter, setActiveFilter] = useState<Category>('Tutte');
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);
  const [lightboxImageIndex, setLightboxImageIndex] = useState<number>(0);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) videoRef.current.volume = 0.3;
    setIsZoomed(false);
  }, [lightboxProject, lightboxImageIndex]);

  const filtered = activeFilter === 'Tutte' ? projects : projects.filter((p) => p.category === activeFilter);

  const openLightbox = useCallback((project: Project) => {
    setLightboxProject(project);
    setLightboxImageIndex(0);
    setIsZoomed(false);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxProject(null);
    setIsZoomed(false);
  }, []);

  const goNext = useCallback(() => {
    if (!lightboxProject) return;
    setLightboxImageIndex((prev) => (prev + 1) % lightboxProject.images.length);
  }, [lightboxProject]);

  const goPrev = useCallback(() => {
    if (!lightboxProject) return;
    setLightboxImageIndex((prev) => (prev - 1 + lightboxProject.images.length) % lightboxProject.images.length);
  }, [lightboxProject]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!lightboxProject) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight' && !isZoomed) goNext();
      if (e.key === 'ArrowLeft' && !isZoomed) goPrev();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxProject, closeLightbox, goNext, goPrev, isZoomed]);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.animate-in-blur');
    if (!els) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('running');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01 });
    els.forEach((el) => observer.observe(el));
    return () => window.disconnect();
  }, [activeFilter]);

  const handleShowAllCategory = (cat: Category) => {
    setActiveFilter(cat);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const isVideo = (src: string) => {
    const decodedSrc = decodeURIComponent(src);
    return decodedSrc.endsWith('.mp4') || decodedSrc.endsWith('.mov') || decodedSrc.endsWith('.webm');
  };

  return (
    <section id="work" ref={sectionRef} className="relative py-24 px-6 z-10">
      <div className="max-w-7xl mx-auto">
        <div className="animate-in-blur flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <h2 className="font-display font-black text-section-lg leading-tight text-foreground">I Lavori</h2>
        </div>
        <div className="animate-in-blur flex flex-wrap gap-2 mb-14">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveFilter(cat)} className={`filter-btn px-4 py-2 text-xs font-mono uppercase tracking-widest ${activeFilter === cat ? 'active' : ''}`} style={{ borderRadius: '2px' }}>
              {cat}
            </button>
          ))}
        </div>
        {activeFilter === 'Tutte' && (
          <div className="space-y-20">
            {contentCategories.map((cat) => {
              const catProjects = projects.filter((p) => p.category === cat);
              if (catProjects.length === 0) return null;
              return (
                <div key={cat} className="animate-in-blur space-y-6">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <h3 className="text-xl font-display font-bold text-foreground tracking-tight">{cat}</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {catProjects.slice(0, 4).map((p) => (
                      <ProjectCard key={p.id} project={p} onClick={openLightbox} />
                    ))}
                  </div>
                  <div className="flex justify-start pt-2">
                    <button onClick={() => handleShowAllCategory(cat)} className="group flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary hover:text-foreground transition-colors">
                      <span>Mostra tutti i {cat}</span>
                      <Icon name="ArrowLongRightIcon" size={16} className="transform group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {activeFilter !== 'Tutte' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((p) => <ProjectCard key={p.id} project={p} onClick={openLightbox} />)}
          </div>
        )}
      </div>

      {lightboxProject && (
        <div className="lightbox-overlay fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex items-center justify-center p-4 select-none" onClick={closeLightbox}>
          <div className="lightbox-content relative max-w-4xl w-full bg-card border border-border overflow-hidden flex flex-col h-[85vh] md:h-auto" style={{ borderRadius: '4px' }} onClick={(e) => e.stopPropagation()}>
            <div className="absolute top-4 right-4 z-20">
              <button onClick={closeLightbox} className="w-9 h-9 rounded-full bg-background/80 border border-border flex items-center justify-center hover:border-primary transition-colors"><Icon name="XMarkIcon" size={18} /></button>
            </div>
            <div className={`relative flex-1 md:aspect-[16/9] w-full bg-black/40 flex items-center justify-center overflow-hidden`}>
              {isVideo(lightboxProject.images[lightboxImageIndex]) ? (
                 <video src={lightboxProject.images[lightboxImageIndex]} className="max-w-full max-h-full aspect-[16/9] object-contain" controls autoPlay playsInline />
              ) : (
                <div 
                  className="flex w-full h-full transition-transform duration-500 ease-in-out" 
                  style={{ transform: `translateX(-${lightboxImageIndex * 100}%)` }}
                >
                  {lightboxProject.images.map((img, i) => (
                    <div key={i} className="relative w-full h-full flex-shrink-0 flex items-center justify-center">
                      <AppImage 
                        src={img} 
                        alt={lightboxProject.alt} 
                        fill 
                        className="object-contain" 
                        style={lightboxProject.id === 9 ? { objectPosition: '40% center' } : {}} 
                        priority 
                      />
                    </div>
                  ))}
                </div>
              )}
              {lightboxProject.images.length > 1 && !isVideo(lightboxProject.images[0]) && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-1.5 bg-background/60 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border/40 z-10">
                  {lightboxProject.images.map((_, i) => <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === lightboxImageIndex ? 'w-4 bg-primary' : 'w-1.5 bg-muted-foreground/40'}`} />)}
                </div>
              )}
            </div>
            <div className="px-6 py-5 flex items-center justify-between gap-4 border-t border-border bg-card z-10 flex-shrink-0">
              <div>
                <span className="text-xs font-mono text-primary uppercase tracking-widest">{lightboxProject.tag}</span>
                <h3 className="text-lg font-display font-bold text-foreground mt-1">{lightboxProject.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{lightboxProject.description}</p>
              </div>
              {lightboxProject.images.length > 1 && !isVideo(lightboxProject.images[0]) && (
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button onClick={goPrev} className="w-10 h-10 border border-border flex items-center justify-center hover:border-primary transition-colors"><Icon name="ChevronLeftIcon" size={18} /></button>
                  <span className="text-xs font-mono text-muted-foreground px-2">{lightboxImageIndex + 1} / {lightboxProject.images.length}</span>
                  <button onClick={goNext} className="w-10 h-10 border border-border flex items-center justify-center hover:border-primary transition-colors"><Icon name="ChevronRightIcon" size={18} /></button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}