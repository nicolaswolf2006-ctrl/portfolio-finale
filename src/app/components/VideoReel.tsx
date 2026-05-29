'use client';

import React, { useState, useRef, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const reelItems = [
{
  id: 1,
  title: 'Brand Reel 2025',
  duration: '1:24',
  category: 'Brand Identity',
  thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_18c706a5c-1776197428714.png",
  thumbnailAlt: 'Cinematic reel thumbnail showing dramatic dark studio with orange rim lighting, deep shadows and moody atmosphere'
},
{
  id: 2,
  title: 'Motion Graphics Showcase',
  duration: '0:58',
  category: 'Motion',
  thumbnail: "https://images.unsplash.com/photo-1713971969519-279bc8de7da0",
  thumbnailAlt: 'Motion graphics still with kinetic particles and light streaks on deep black background, dim atmospheric glow'
},
{
  id: 3,
  title: 'Social Media Reels',
  duration: '2:10',
  category: 'Social',
  thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_1038733fd-1778802030262.png",
  thumbnailAlt: 'Social reel compilation thumbnail with dark cinematic grade, dim product lighting and shadow-heavy composition'
}];


export default function VideoReel() {
  const [activeReel, setActiveReel] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll reveal
  useEffect(() => {
    const els = sectionRef?.current?.querySelectorAll('.animate-in-blur');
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
      { threshold: 0.1 }
    );
    els?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  const handlePlay = () => setIsPlaying(true);
  const handleClose = () => setIsPlaying(false);

  return (
    <section
      id="reel"
      ref={sectionRef}
      className="relative py-24 px-6 z-10 border-t border-border">
      
      {/* Background blob */}
      <div className="absolute top-0 right-1/4 w-96 h-96 blob-accent pointer-events-none" aria-hidden="true" />
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="animate-in-blur flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-primary mb-3">
              Motion Work
            </p>
            <h2 className="font-display font-black text-section-lg leading-tight text-foreground">
              The Reel
            </h2>
          </div>
          <p className="text-muted-foreground max-w-xs text-sm leading-relaxed">
            Motion graphics, reels, and video edits that move audiences and drive results.
          </p>
        </div>

        {/* Main reel display */}
        <div className="animate-in-blur grid lg:grid-cols-3 gap-6">
          {/* Featured thumbnail — spans 2 cols */}
          <div className="lg:col-span-2 relative group overflow-hidden bg-card border border-border cursor-pointer" style={{ borderRadius: '4px' }}>
            <div className="relative aspect-video overflow-hidden">
              <AppImage
                src={reelItems?.[activeReel]?.thumbnail}
                alt={reelItems?.[activeReel]?.thumbnailAlt}
                fill
                className="object-cover work-card-img"
                priority />
              
              {/* Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

              {/* Play button */}
              <button
                onClick={handlePlay}
                className="absolute inset-0 flex items-center justify-center group/play"
                aria-label={`Play ${reelItems?.[activeReel]?.title}`}>
                
                <div className="w-20 h-20 rounded-full bg-primary/90 border-2 border-primary flex items-center justify-center group-hover/play:scale-110 transition-transform duration-300 shadow-[0_0_40px_rgba(232,68,10,0.4)]">
                  <Icon name="PlayIcon" size={32} variant="solid" className="text-white ml-1" />
                </div>
              </button>

              {/* Duration badge */}
              <div className="absolute top-4 right-4 px-2.5 py-1 bg-background/80 backdrop-blur-sm border border-border">
                <span className="text-xs font-mono text-foreground">{reelItems?.[activeReel]?.duration}</span>
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 py-4 border-t border-border flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-primary uppercase tracking-widest">
                  {reelItems?.[activeReel]?.category}
                </span>
                <h3 className="text-base font-display font-bold text-foreground mt-0.5">
                  {reelItems?.[activeReel]?.title}
                </h3>
              </div>
              <button
                onClick={handlePlay}
                className="flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-primary transition-colors">
                
                <Icon name="PlayCircleIcon" size={16} variant="solid" className="text-primary" />
                Play Full
              </button>
            </div>
          </div>

          {/* Reel list */}
          <div className="flex flex-col gap-3">
            {reelItems?.map((reel, i) =>
            <button
              key={reel?.id}
              onClick={() => {setActiveReel(i);setIsPlaying(false);}}
              className={`group relative overflow-hidden bg-card border text-left transition-all duration-300 ${
              activeReel === i ? 'border-primary/50' : 'border-border hover:border-border/80'}`
              }
              style={{ borderRadius: '4px' }}>
              
                <div className="flex items-center gap-3 p-3">
                  {/* Thumb */}
                  <div className="relative w-20 h-14 flex-shrink-0 overflow-hidden" style={{ borderRadius: '2px' }}>
                    <AppImage
                    src={reel?.thumbnail}
                    alt={reel?.thumbnailAlt}
                    fill
                    className="object-cover"
                    sizes="80px" />
                  
                    {activeReel === i &&
                  <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                        <Icon name="PlayIcon" size={14} variant="solid" className="text-white" />
                      </div>
                  }
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-mono text-muted-foreground">{reel?.category}</p>
                    <p className="text-sm font-semibold text-foreground truncate mt-0.5">{reel?.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{reel?.duration}</p>
                  </div>

                  {activeReel === i &&
                <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 animate-pulse" />
                }
                </div>

                {activeReel === i &&
              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
              }
              </button>
            )}

            {/* CTA */}
            <div className="mt-auto pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground mb-3 font-mono">
                Need custom video content?
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors">
                
                Let&apos;s Talk
                <Icon name="ArrowRightIcon" size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* Video lightbox modal */}
      {isPlaying &&
      <div
        className="lightbox-overlay fixed inset-0 z-50 bg-background/98 backdrop-blur-xl flex items-center justify-center p-4"
        onClick={handleClose}>
        
          <div
          className="lightbox-content relative max-w-5xl w-full"
          onClick={(e) => e?.stopPropagation()}>
          
            {/* Close */}
            <button
            onClick={handleClose}
            className="absolute -top-12 right-0 flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Close video">
            
              <Icon name="XMarkIcon" size={18} />
              Close
            </button>

            <div className="relative aspect-video w-full bg-card border border-border overflow-hidden" style={{ borderRadius: '4px' }}>
              <AppImage
              src={reelItems?.[activeReel]?.thumbnail}
              alt={reelItems?.[activeReel]?.thumbnailAlt}
              fill
              className="object-cover"
              priority />
            
              <div className="absolute inset-0 flex items-center justify-center bg-background/50">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center mx-auto mb-4">
                    <Icon name="PlayIcon" size={40} variant="solid" className="text-primary ml-2" />
                  </div>
                  <p className="text-sm font-mono text-muted-foreground">
                    Video preview — connect your video source
                  </p>
                  <p className="text-lg font-display font-bold text-foreground mt-2">
                    {reelItems?.[activeReel]?.title}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </section>);

}