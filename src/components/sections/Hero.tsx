'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ParticleBackground from '@/components/ParticleBackground';
import { useLanguage } from '@/context/LanguageContext';
import { Download, ArrowRight, Mail } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const title1Ref = useRef<HTMLHeadingElement>(null);
  const title2Ref = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  const { t } = useLanguage();

  useEffect(() => {
    // GSAP Timeline for premium entrance
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(
      [title1Ref.current, title2Ref.current],
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, delay: 0.2 }
    )
      .fromTo(
        subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        '-=0.8'
      )
      .fromTo(
        buttonsRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        '-=0.8'
      );
  }, [t]); // Re-run animation if language changes to re-reveal

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex flex-col justify-center items-center px-6 md:px-12 overflow-hidden bg-background"
      ref={containerRef}
    >
      <ParticleBackground />
      
      <div className="z-10 text-center max-w-4xl mx-auto mt-20 md:mt-0">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-outfit font-extrabold tracking-tight mb-4">
          <div className="overflow-hidden">
            <span ref={title1Ref} className="block text-foreground">
              {t.hero.greeting}
            </span>
          </div>
          <div className="overflow-hidden mt-2 pb-2">
            <span ref={title2Ref} className="block text-gradient">
              {t.hero.role}
            </span>
          </div>
        </h1>
        
        <p ref={subtitleRef} className="mt-8 text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto font-inter leading-relaxed">
          {t.hero.description}
        </p>
        
        <div ref={buttonsRef} className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <a
            href="#projects"
            className="flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white rounded-full font-semibold text-base md:text-lg hover:bg-secondary/90 transition-all shadow-[0_0_20px_rgba(99,102,241,0.5)] hover:shadow-[0_0_40px_rgba(99,102,241,0.8)] hover:-translate-y-1 w-full sm:w-auto text-center"
          >
            {t.hero.viewProjects} <ArrowRight size={20} />
          </a>
          
          <a
            href="/cv.pdf"
            download="John_Doe_CV.pdf"
            className="flex items-center justify-center gap-2 px-8 py-4 bg-primary/20 backdrop-blur-md border border-foreground/10 text-foreground rounded-full font-semibold text-base md:text-lg hover:bg-primary/40 transition-all hover:-translate-y-1 w-full sm:w-auto text-center hover:border-accent/50"
          >
            <Download size={20} /> {t.hero.downloadCV}
          </a>

          <a
            href="#contact"
            className="flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-foreground/20 text-foreground rounded-full font-semibold text-base md:text-lg hover:bg-foreground/5 transition-all w-full sm:w-auto text-center"
          >
            {t.hero.contactMe} <Mail size={20} />
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50 z-10">
        <div className="w-8 h-12 border-2 border-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-secondary rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
