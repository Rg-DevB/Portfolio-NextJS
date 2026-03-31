'use client';

import ScrollReveal from '@/components/ScrollReveal';
import { useLanguage } from '@/context/LanguageContext';
import { GraduationCap, Award, Calendar } from 'lucide-react';

const EDUCATION_EN = [
  {
    type: 'degree',
    title: 'Master of Science in Computer Science',
    institution: 'University of Technology',
    date: '2016 - 2018',
    description: 'Specialized in Software Engineering and Distributed Systems. Graduated with Honors.'
  },
  {
    type: 'degree',
    title: 'Bachelor of Science in Information Technology',
    institution: 'State University',
    date: '2012 - 2016',
    description: 'Foundation in programming, data structures, and computer architecture.'
  },
  {
    type: 'certification',
    title: 'AWS Certified Solutions Architect',
    institution: 'Amazon Web Services',
    date: '2021',
    description: 'Validated expertise in designing scalable and robust systems on AWS.'
  }
];

const EDUCATION_FR = [
  {
    type: 'degree',
    title: 'Master en Informatique',
    institution: 'Université de Technologie',
    date: '2016 - 2018',
    description: 'Spécialisation en Ingénierie Logicielle et Systèmes Distribués. Obtenu avec Mention.'
  },
  {
    type: 'degree',
    title: 'Licence en Technologie de l\'Information',
    institution: 'Université d\'État',
    date: '2012 - 2016',
    description: 'Fondamentaux en programmation, structures de données et architecture logicielle.'
  },
  {
    type: 'certification',
    title: 'Architecte Solutions Certifié AWS',
    institution: 'Amazon Web Services',
    date: '2021',
    description: 'Expertise validée dans la conception de systèmes scalables et robustes sur AWS.'
  }
];

export default function Education() {
  const { t, language } = useLanguage();
  const educationData = language === 'fr' ? EDUCATION_FR : EDUCATION_EN;

  return (
    <section id="education" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto relative">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <ScrollReveal>
        <div className="mb-20 text-center">
          <h2 className="text-3xl md:text-5xl font-outfit font-bold mb-4 text-foreground">
            {t.education.title} <span className="text-gradient">{t.education.subtitle}</span>
          </h2>
          <div className="w-20 h-1 bg-secondary rounded-full mx-auto" />
          <p className="text-foreground/60 max-w-2xl mx-auto mt-6 font-inter text-sm md:text-base">
            {t.education.desc}
          </p>
        </div>
      </ScrollReveal>

      <div className="max-w-4xl mx-auto space-y-8">
        {educationData.map((item, index) => (
          <ScrollReveal key={index} delay={index * 0.1}>
            <div className="group relative glass-card p-6 md:p-8 rounded-3xl border border-foreground/5 
                hover:border-accent/40 bg-background hover:bg-background/80 flex flex-col md:flex-row 
                items-start md:items-center gap-6 md:gap-8 transition-all duration-300 hover:shadow-[0_15px_30px_rgba(34,197,94,0.05)]
                hover:-translate-y-1">
              
              <div className="flex-shrink-0 w-16 h-16 md:w-24 md:h-24 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:scale-110 transition-transform duration-300">
                {item.type === 'degree' ? <GraduationCap size={32} className="md:w-10 md:h-10" /> : <Award size={32} className="md:w-10 md:h-10" />}
              </div>
              
              <div className="flex-grow">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                  <h3 className="text-xl md:text-2xl font-bold font-outfit text-foreground group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <span className="flex items-center gap-1.5 text-xs md:text-sm font-semibold tracking-wider bg-primary/20 text-foreground/80 px-3 py-1 rounded-full whitespace-nowrap border border-foreground/10">
                    <Calendar size={14} /> {item.date}
                  </span>
                </div>
                <h4 className="text-base md:text-lg font-medium text-foreground/80 mb-3">{item.institution}</h4>
                <p className="text-foreground/60 text-sm md:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
