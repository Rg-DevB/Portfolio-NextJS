'use client';

import ScrollReveal from '@/components/ScrollReveal';
import { useLanguage } from '@/context/LanguageContext';

export default function Skills() {
  const { t } = useLanguage();

  const SKILL_CATEGORIES = [
    {
      title: t.skills.categories.frontend,
      skills: [
        { name: 'React / Next.js', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'Framer Motion / GSAP', level: 85 },
      ]
    },
    {
      title: t.skills.categories.backend,
      skills: [
        { name: 'Node.js / Express', level: 88 },
        { name: 'PostgreSQL / SQL', level: 85 },
        { name: 'RESTful APIs / GraphQL', level: 80 },
        { name: 'Prisma / ORMs', level: 82 },
      ]
    },
    {
      title: t.skills.categories.tools,
      skills: [
        { name: 'Git & GitHub', level: 92 },
        { name: 'Docker', level: 75 },
        { name: 'AWS Basics', level: 70 },
        { name: 'CI/CD Pipelines', level: 80 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 md:py-32 px-6 md:px-12 bg-primary/10 relative">
      <div className="max-w-7xl mx-auto">
        
        <ScrollReveal>
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-5xl font-outfit font-bold mb-4 text-foreground">
              {t.skills.title} <span className="text-gradient">{t.skills.subtitle}</span>
            </h2>
            <div className="w-20 h-1 bg-secondary rounded-full mx-auto" />
            <p className="text-foreground/60 max-w-2xl mx-auto mt-6 font-inter text-sm md:text-base">
              {t.skills.desc}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {SKILL_CATEGORIES.map((category, catIndex) => (
            <ScrollReveal key={category.title} delay={catIndex * 0.15}>
              <div className="glass p-8 rounded-3xl border border-foreground/10 relative overflow-hidden group bg-background/50">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl group-hover:bg-secondary/20 transition-colors duration-500" />
                
                <h3 className="text-2xl font-outfit font-bold text-foreground mb-8 border-b border-foreground/10 pb-4">
                  {category.title}
                </h3>
                
                <div className="space-y-6">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-foreground/90">{skill.name}</span>
                        <span className="text-xs text-secondary font-mono font-bold">{skill.level}%</span>
                      </div>
                      <div className="h-2 w-full bg-primary/30 rounded-full overflow-hidden border border-foreground/5 shadow-inner">
                        <div 
                          className="h-full bg-gradient-to-r from-secondary to-accent rounded-full transition-all duration-1000 ease-out"
                          style={{ 
                            width: `${skill.level}%`,
                          }}
                        />
                      </div>
                    </div>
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
