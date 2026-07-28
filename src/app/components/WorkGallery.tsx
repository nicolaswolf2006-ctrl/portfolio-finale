'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

type CategoryKey = 'tutte' | 'social' | 'metaAds' | 'grafica' | 'fotografie';

interface ProjectMeta {
  id: number;
  translationKey: string;
  categoryKey: Exclude<CategoryKey, 'tutte'>;
  images: string[];
}

const projectData: ProjectMeta[] = [
  {
    id: 1,
    translationKey: 'postMerch',
    categoryKey: 'social',
    images: ["/images/postmerch-1.jpg", "/images/postmerch-2.jpg", "/images/postmerch-3.jpg", "/images/postmerch-4.jpg"]
  },
  {
    id: 2,
    translationKey: 'investimento',
    categoryKey: 'social',
    images: ["/images/investimento 1.jpg", "/images/investimento 2.jpg", "/images/investimento 3.jpg", "/images/investimento 4.jpg"]
  },
  {
    id: 3,
    translationKey: 'dizionario',
    categoryKey: 'social',
    images: ["/images/DIzionario-Immobliare-1-FINALE.mp4"]
  },
  {
    id: 4,
    translationKey: 'cristellaSpot',
    categoryKey: 'social',
    images: ["/images/Cristella_SpotOrizzontaleFinale.mp4"]
  },
  {
    id: 5,
    translationKey: 'ads1',
    categoryKey: 'metaAds',
    images: ["/images/ADS 1 FINALE.mp4"]
  },
  {
    id: 6,
    translationKey: 'finaleAdsAi',
    categoryKey: 'metaAds',
    images: ["/images/Finale ADS AI Content.mp4"]
  },
  {
    id: 7,
    translationKey: 'motionLogo',
    categoryKey: 'social',
    images: ["https://images.unsplash.com/photo-1704374769740-745b6977517b", "https://images.unsplash.com/photo-1550684848-fac1c5b4e853"]
  },
  {
    id: 8,
    translationKey: 'kineticTypography',
    categoryKey: 'social',
    images: ["https://img.rocket.new/generatedImages/rocket_gen_img_1ae2516b6-1776063800661.png", "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe"]
  },
  {
    id: 9,
    translationKey: 'cristellaPackaging',
    categoryKey: 'grafica',
    images: ["/images/Cristella_Packaging.jpg"]
  },
  {
    id: 10,
    translationKey: 'cristellaInfografica',
    categoryKey: 'grafica',
    images: ["/images/cristella_infografica.jpg"]
  },
  {
    id: 16,
    translationKey: 'slides16',
    categoryKey: 'grafica',
    images: ["/images/1.jpg", "/images/2.jpg", "/images/3.jpg", "/images/4.jpg", "/images/5.jpg", "/images/6.jpg", "/images/7.jpg", "/images/8.jpg", "/images/9.jpg", "/images/10.jpg", "/images/11.jpg", "/images/12.jpg", "/images/13.jpg", "/images/14.jpg", "/images/15.jpg", "/images/16.jpg"]
  },
  {
    id: 11,
    translationKey: 'shootingProdotto',
    categoryKey: 'fotografie',
    images: ["/images/ballerina1.jpg", "/images/ballerina2.jpg", "/images/ballerina3.jpg", "/images/ballerina4.jpg", "/images/ballerina5.jpg", "/images/ballerina6.jpg"]
  },
  {
    id: 12,
    translationKey: 'shootingBrand',
    categoryKey: 'fotografie',
    images: ["/images/Foto 1.jpg", "/images/Foto 2.jpg", "/images/Foto 3.jpg", "/images/Foto 4.jpg", "/images/Foto 5.jpg", "/images/Foto 6.jpg", "/images/Foto 7.jpg", "/images/Foto 8.jpg"]
  },
  {
    id: 13,
    translationKey: 'lavoro3',
    categoryKey: 'metaAds',
    images: ["/images/lavoro 3.jpg"]
  },
  {
    id: 14,
    translationKey: 'lavoro4',
    categoryKey: 'metaAds',
    images: ["/images/lavoro 4.png"]
  },
  {
    id: 15,
    translationKey: 'progettoStillLife',
    categoryKey: 'fotografie',
    images: ["/images/StillLife 1.jpg", "/images/StillLife 2.jpg", "/images/StillLife 3.jpg", "/images/StillLife 4.jpg"]
  }
];

const categoriesList: CategoryKey[] = ['tutte', 'social', 'metaAds', 'grafica', 'fotografie'];
const contentCategoriesKeys: Exclude<CategoryKey, 'tutte'>[] = ['social', 'metaAds', 'grafica', 'fotografie'];

function ProjectCard({ projectKey, images, categoryKey, onClick }: { projectKey: string; images: string[]; categoryKey: string; onClick: (project: any) => void }) {
  const { t } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);

  const title = t(`projects.${projectKey}.title`);
  const description = t(`projects.${projectKey}.description`);
  const alt = t(`projects.${projectKey}.alt`);
  const tag = t(`projects.${projectKey}.tag`);

  const projectObj = { id: projectKey, title, description, alt, tag, images, category: categoryKey };

  const isVideo = (src: string) => {
    const decodedSrc = decodeURIComponent(src);
    return decodedSrc.endsWith('.mp4') || decodedSrc.endsWith('.mov') || decodedSrc.endsWith('.webm');
  };

  const isVertical = categoryKey === 'social';
  const imageStyle = projectKey === 'cristellaPackaging' ? { objectPosition: '40% center' } : {};

  useEffect(() => {
    if (images.length >= 10 || images.length <= 1 || isVideo(images[0])) {
      setCurrentSlide(0);
      return;
    }
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [images]);

  return (
    <div
      className="work-card group relative overflow-hidden bg-card border border-border card-hover-glow cursor-pointer"
      style={{ borderRadius: '4px' }}
      onClick={() => onClick(projectObj)}>
      <div className={`relative overflow-hidden bg-black/20 ${isVertical ? 'aspect-[4/5]' : 'aspect-square'}`}>
        {isVideo(images[0]) ? (
          <video src={images[0]} className="object-cover w-full h-full work-card-img" muted playsInline loop autoPlay />
        ) : (
          <div className="flex w-full h-full transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            {images.map((img) => (
              <div key={img} className="relative w-full h-full flex-shrink-0">
                <AppImage 
                    src={img} 
                    alt={alt} 
                    fill 
                    className="object-cover work-card-img" 
                    style={imageStyle} 
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" 
                />
              </div>
            ))}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-500 z-10" />
        
        {images.length > 1 && images.length < 10 && !isVideo(images[0]) && (
          <div className="absolute top-3 right-3 z-20 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-mono text-white flex items-center gap-1 border border-white/10" style={{ borderRadius: '2px' }}>
            <Icon name="Square2StackIcon" size={12} />
            <span>{currentSlide + 1} / {images.length}</span>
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
          <p className="text-sm font-semibold text-foreground truncate">{title}</p>
          <p className="text-xs text-muted-foreground mt-0.5 truncate">{description}</p>
        </div>
        <Icon name="ArrowUpRightIcon" size={16} className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
      </div>
    </div>
  );
}

export default function WorkGallery() {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState<CategoryKey>('tutte');
  const [lightboxProject, setLightboxProject] = useState<any | null>(null);
  const [lightboxImageIndex, setLightboxImageIndex] = useState<number>(0);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (lightboxProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [lightboxProject]);

  const filtered = activeFilter === 'tutte' 
    ? projectData 
    : projectData.filter((p) => p.categoryKey === activeFilter);

  const openLightbox = useCallback((project: any) => {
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
    return () => observer.disconnect();
  }, [activeFilter]);

  const handleShowAllCategory = (cat: CategoryKey) => {
    setActiveFilter(cat);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const isVideo = (src: string) => {
    const decodedSrc = decodeURIComponent(src);
    return decodedSrc.endsWith('.mp4') || decodedSrc.endsWith('.mov') || decodedSrc.endsWith('.webm');
  };

  return (
    <>
      <section id="work" ref={sectionRef} className="relative py-24 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="animate-in-blur flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <h2 className="font-display font-black text-section-lg leading-tight text-foreground">{t('sectionTitle')}</h2>
          </div>
          <div className="animate-in-blur flex flex-wrap gap-2 mb-14">
            {categoriesList.map((cat) => (
              <button key={cat} onClick={() => setActiveFilter(cat)} className={`filter-btn px-4 py-2 text-xs font-mono uppercase tracking-widest ${activeFilter === cat ? 'active' : ''}`} style={{ borderRadius: '2px' }}>
                {t(`categories.${cat}`)}
              </button>
            ))}
          </div>
          {activeFilter === 'tutte' && (
            <div className="space-y-20">
              {contentCategoriesKeys.map((cat) => {
                const catProjects = projectData.filter((p) => p.categoryKey === cat);
                if (catProjects.length === 0) return null;
                return (
                  <div key={cat} className="animate-in-blur space-y-6">
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <h3 className="text-xl font-display font-bold text-foreground tracking-tight">{t(`categories.${cat}`)}</h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {catProjects.slice(0, 4).map((p) => (
                        <ProjectCard key={p.id} projectKey={p.translationKey} images={p.images} categoryKey={p.categoryKey} onClick={openLightbox} />
                      ))}
                    </div>
                    <div className="flex justify-start pt-2">
                      <button onClick={() => handleShowAllCategory(cat)} className="group flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary hover:text-foreground transition-colors">
                        <span>{t('labels.showAll')} {t(`categories.${cat}`)}</span>
                        <Icon name="ArrowLongRightIcon" size={16} className="transform group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          {activeFilter !== 'tutte' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((p) => <ProjectCard key={p.id} projectKey={p.translationKey} images={p.images} categoryKey={p.categoryKey} onClick={openLightbox} />)}
            </div>
          )}
        </div>
      </section>

      {/* LIGHTBOX OTTIMIZZATO PER MOBILE */}
      {lightboxProject && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-2 sm:p-4 bg-background/95 backdrop-blur-xl select-none overflow-y-auto" onClick={closeLightbox}>
          <div className="lightbox-content relative max-w-4xl w-full bg-card border border-border overflow-y-auto md:overflow-hidden flex flex-col my-auto max-h-[96vh] sm:max-h-[90vh]" style={{ borderRadius: '4px' }} onClick={(e) => e.stopPropagation()}>
            <div className="absolute top-4 right-4 z-30">
              <button onClick={closeLightbox} className="w-9 h-9 rounded-full bg-background/80 border border-border flex items-center justify-center hover:border-primary transition-colors"><Icon name="XMarkIcon" size={18} /></button>
            </div>
            
            {/* Struttura Responsive: Su mobile l'immagine e i controlli delle slide sono sopra, tutto il testo scorre sotto */}
            <div className="flex flex-col w-full">
              
              {/* Contenitore Immagine/Video più grande su mobile */}
              <div className={`relative w-full aspect-[4/5] sm:aspect-[16/9] bg-black/40 flex items-center justify-center overflow-hidden flex-shrink-0`}>
                {isVideo(lightboxProject.images[lightboxImageIndex]) ? (
                   <video src={lightboxProject.images[lightboxImageIndex]} className="w-full h-full object-contain" controls autoPlay playsInline />
                ) : (
                  <div 
                    className="flex w-full h-full transition-transform duration-500 ease-in-out" 
                    style={{ transform: `translateX(-${lightboxImageIndex * 100}%)` }}
                  >
                    {lightboxProject.images.map((img: string, i: number) => (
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
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-1.5 bg-background/60 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border/40 z-20">
                    {lightboxProject.images.map((_: any, i: number) => <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === lightboxImageIndex ? 'w-4 bg-primary' : 'w-1.5 bg-muted-foreground/40'}`} />)}
                  </div>
                )}
              </div>

              {/* Pulsanti di navigazione slide posizionati subito sotto l'immagine su mobile */}
              {lightboxProject.images.length > 1 && !isVideo(lightboxProject.images[0]) && (
                <div className="flex items-center justify-between px-6 py-3 bg-card/90 border-b border-border z-20 flex-shrink-0">
                  <button onClick={goPrev} className="flex items-center gap-1.5 px-3 py-1.5 border border-border text-xs font-mono uppercase tracking-wider hover:border-primary transition-colors" style={{ borderRadius: '2px' }}>
                    <Icon name="ChevronLeftIcon" size={14} />
                    <span>Prec</span>
                  </button>
                  <span className="text-xs font-mono text-muted-foreground">{lightboxImageIndex + 1} / {lightboxProject.images.length}</span>
                  <button onClick={goNext} className="flex items-center gap-1.5 px-3 py-1.5 border border-border text-xs font-mono uppercase tracking-wider hover:border-primary transition-colors" style={{ borderRadius: '2px' }}>
                    <span>Succ</span>
                    <Icon name="ChevronRightIcon" size={14} />
                  </button>
                </div>
              )}

              {/* Blocco testuale in basso (Titolo, Tag e Descrizione estesa senza comprimere l'immagine) */}
              <div className="px-6 py-5 bg-card z-10 flex flex-col space-y-2">
                <span className="text-xs font-mono text-primary uppercase tracking-widest">{lightboxProject.tag}</span>
                <h3 className="text-lg md:text-xl font-display font-bold text-foreground">{lightboxProject.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed pt-1">{lightboxProject.description}</p>
              </div>

            </div>

          </div>
        </div>
      )}
    </>
  );
}