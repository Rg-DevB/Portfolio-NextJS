'use client';

import ScrollReveal from '@/components/ScrollReveal';
import { fadeUp } from '@/lib/animations';
import { Code2, Server, TerminalSquare } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  const categories = [
    {
      title: t.about.categories.frontend.title,
      icon: <Code2 className="text-secondary w-8 h-8 mb-4" />,
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'GSAP'],
      description: t.about.categories.frontend.desc,
    },
    {
      title: t.about.categories.backend.title,
      icon: <Server className="text-accent w-8 h-8 mb-4" />,
      skills: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Redis'],
      description: t.about.categories.backend.desc,
    },
    {
      title: t.about.categories.tools.title,
      icon: <TerminalSquare className="text-foreground/70 w-8 h-8 mb-4" />,
      skills: ['Git', 'Docker', 'AWS', 'Vercel', 'CI/CD'],
      description: t.about.categories.tools.desc,
    },
  ];

  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto relative">
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
      
      <ScrollReveal>
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-outfit font-bold mb-4 text-foreground">
            {t.about.title} <span className="text-gradient">{t.about.subtitle}</span>
          </h2>
          <div className="w-20 h-1 bg-secondary rounded-full" />
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <ScrollReveal delay={0.2} variant={fadeUp}>
          <div className="space-y-6 text-foreground/80 font-inter text-lg leading-relaxed">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <p>{t.about.p3}</p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {categories.map((cat, index) => (
            <ScrollReveal key={cat.title} delay={0.3 + index * 0.1}>
              <div className="glass-card p-6 rounded-2xl hover:-translate-y-2 transition-all duration-300 group border-primary/20 bg-background/40 hover:bg-background/60">
                {cat.icon}
                <h3 className="text-xl font-bold font-outfit mb-2 text-foreground group-hover:text-secondary transition-colors">
                  {cat.title}
                </h3>
                <p className="text-sm text-foreground/60 mb-4 h-10">
                  {cat.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map(skill => (
                    <span key={skill} className="text-xs font-medium px-2.5 py-1 bg-primary/30 rounded-full border border-foreground/10 text-foreground/80 shadow-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
