'use client';

import ScrollReveal from '@/components/ScrollReveal';
import { useLanguage } from '@/context/LanguageContext';

const EXPERIENCES_EN = [
  {
    role: 'Senior Software Engineer',
    company: 'Tech Innovators Inc.',
    date: '2023 - Present',
    description: 'Spearheaded the development of a high-performance analytics dashboard using Next.js and WebGL, improving data visualization render times by 40%. Led a team of 4 developers.',
  },
  {
    role: 'Full Stack Developer',
    company: 'Digital Solutions Agency',
    date: '2020 - 2023',
    description: 'Designed and implemented robust backend architectures with Node.js and PostgreSQL for enterprise clients. Integrated complex third-party payment gateways and APIs.',
  },
  {
    role: 'Frontend Developer',
    company: 'Creative Studios',
    date: '2018 - 2020',
    description: 'Built responsive and interactive user interfaces using React and Redux. Collaborated closely with designers to ensure pixel-perfect implementation of UI/UX designs.',
  },
];

const EXPERIENCES_FR = [
  {
    role: 'Ingénieur Logiciel Senior',
    company: 'Tech Innovators Inc.',
    date: '2023 - Présent',
    description: 'Direction du développement d\'un tableau de bord d\'analyse haute performance utilisant Next.js et WebGL, améliorant les temps de rendu de 40%. Gestion d\'une équipe de 4 développeurs.',
  },
  {
    role: 'Développeur Full Stack',
    company: 'Agence Digital Solutions',
    date: '2020 - 2023',
    description: 'Conception et mise en œuvre d\'architectures backend robustes avec Node.js et PostgreSQL pour des clients entreprises. Intégration de passerelles de paiement tierces complexes.',
  },
  {
    role: 'Développeur Frontend',
    company: 'Studios Créatifs',
    date: '2018 - 2020',
    description: 'Création d\'interfaces utilisateur réactives et interactives avec React et Redux. Étroite collaboration avec les designers pour garantir une implémentation parfaite (pixel-perfect).',
  },
];

export default function Experience() {
  const { t, language } = useLanguage();
  const currentExperiences = language === 'fr' ? EXPERIENCES_FR : EXPERIENCES_EN;

  return (
    <section id="experience" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto relative">
      
      <ScrollReveal>
        <div className="mb-20 text-center">
          <h2 className="text-3xl md:text-5xl font-outfit font-bold mb-4 text-foreground">
            {t.experience.title} <span className="text-gradient">{t.experience.subtitle}</span>
          </h2>
          <div className="w-20 h-1 bg-secondary rounded-full mx-auto" />
        </div>
      </ScrollReveal>

      <div className="relative max-w-4xl mx-auto">
        {/* Animated Central Timeline Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-foreground/10 -translate-x-1/2 rounded-full overflow-hidden">
          <div className="w-full h-full bg-gradient-to-b from-secondary via-accent to-secondary animate-float opacity-50" />
        </div>

        <div className="space-y-16">
          {currentExperiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <ScrollReveal key={index} delay={0.2}>
                <div className={`relative flex flex-col md:flex-row items-center justify-between ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-background border-2 border-secondary rounded-full transform -translate-x-1/2 z-10 shadow-[0_0_10px_rgba(99,102,241,0.8)]" />

                  {/* Content Container (half width on desktop) */}
                  <div className={`w-full md:w-[calc(50%-2rem)] pl-12 md:pl-0 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                    <div className="glass p-8 rounded-2xl hover:border-secondary/30 bg-background/50 border-foreground/10 transition-colors duration-300 relative group overflow-hidden shadow-sm">
                      <div className={`absolute top-0 ${isEven ? 'right-0' : 'left-0'} w-1 h-full bg-gradient-to-b from-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                      
                      <span className="text-sm font-mono text-secondary mb-2 block font-bold">{exp.date}</span>
                      <h3 className="text-2xl font-outfit font-bold text-foreground mb-1 group-hover:text-secondary transition-colors duration-300">
                        {exp.role}
                      </h3>
                      <h4 className="text-lg font-medium text-foreground/80 mb-4">{exp.company}</h4>
                      <p className="text-foreground/70 text-sm md:text-base font-inter leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                  
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
