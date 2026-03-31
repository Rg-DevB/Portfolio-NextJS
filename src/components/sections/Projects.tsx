'use client';

import ScrollReveal from '@/components/ScrollReveal';
import { ExternalLink, Github } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const PROJECTS_EN = [
  {
    title: 'Oryon Algo-Trading System',
    description: 'A robust, high-performance algorithmic trading system built for MetaTrader 5, processing real-time market data to execute advanced quantitative strategies.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80',
    tags: ['MQL5', 'C++', 'Data Analysis', 'Finance'],
    github: '#',
    live: '#',
  },
  {
    title: 'Antigravity Workspace',
    description: 'A sophisticated productivity suite featuring real-time collaboration, complex state management, and an award-winning glassmorphism user interface.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Zustand'],
    github: '#',
    live: '#',
  },
  {
    title: 'Nexus Data Pipeline',
    description: 'An enterprise-grade data ingestion pipeline handling millions of events per minute, with comprehensive monitoring and automated fault recovery.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80',
    tags: ['Node.js', 'Kafka', 'PostgreSQL', 'Docker'],
    github: '#',
    live: '#',
  },
];

const PROJECTS_FR = [
  {
    title: 'Système de Trading Algorithmique Oryon',
    description: 'Un système de trading algorithmique robuste et performant conçu pour MetaTrader 5, traitant les données de marché en temps réel pour exécuter des stratégies quantitatives.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80',
    tags: ['MQL5', 'C++', 'Data Analysis', 'Finance'],
    github: '#',
    live: '#',
  },
  {
    title: 'Antigravity Workspace',
    description: 'Une suite de productivité sophistiquée offrant une collaboration en temps réel, une gestion d\'état complexe et une interface utilisateur récompensée.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Zustand'],
    github: '#',
    live: '#',
  },
  {
    title: 'Pipeline de Données Nexus',
    description: 'Un pipeline d\'ingestion de données de niveau entreprise gérant des millions d\'événements par minute, avec supervision complète et récupération automatisée.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80',
    tags: ['Node.js', 'Kafka', 'PostgreSQL', 'Docker'],
    github: '#',
    live: '#',
  },
];

export default function Projects() {
  const { t, language } = useLanguage();
  const currentProjects = language === 'fr' ? PROJECTS_FR : PROJECTS_EN;

  return (
    <section id="projects" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto relative">
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
      
      <ScrollReveal>
        <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-outfit font-bold mb-4 text-foreground">
              {t.projects.title} <span className="text-gradient">{t.projects.subtitle}</span>
            </h2>
            <div className="w-20 h-1 bg-secondary rounded-full" />
          </div>
          <p className="text-foreground/60 max-w-md font-inter text-sm md:text-base">
            {t.projects.desc}
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {currentProjects.map((project, index) => (
          <ScrollReveal key={project.title} delay={index * 0.15}>
            <div className="group relative rounded-2xl overflow-hidden glass-card border-foreground/10 hover:border-secondary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(99,102,241,0.15)] flex flex-col h-full bg-background/50">
              
              {/* Image Container */}
              <div className="relative h-56 w-full overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-outfit font-bold text-foreground mb-3 group-hover:text-secondary transition-colors">
                  {project.title}
                </h3>
                <p className="text-foreground/70 text-sm font-inter mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-semibold px-2.5 py-1 bg-primary/40 text-secondary/90 rounded border border-foreground/5 shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-foreground/10">
                  <a 
                    href={project.github} 
                    className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                  >
                    <Github size={18} /> {t.projects.code}
                  </a>
                  <a 
                    href={project.live} 
                    className="flex items-center gap-2 text-sm font-medium text-secondary hover:text-accent transition-colors"
                  >
                    {t.projects.liveDemo} <ExternalLink size={18} />
                  </a>
                </div>
              </div>

            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
