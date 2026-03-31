'use client';

import ScrollReveal from '@/components/ScrollReveal';
import { Send } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12 max-w-5xl mx-auto relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-secondary/10 rounded-full blur-[150px] -z-10 pointer-events-none" />

      <ScrollReveal>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-outfit font-bold mb-4 text-foreground">
            {t.contact.title} <span className="text-gradient">{t.contact.subtitle}</span>
          </h2>
          <div className="w-20 h-1 bg-secondary rounded-full mx-auto" />
          <p className="text-foreground/60 max-w-2xl mx-auto mt-6 font-inter text-sm md:text-base">
            {t.contact.desc}
          </p>
        </div>
      </ScrollReveal>

      <div className="glass-card bg-background/50 border-foreground/10 rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-xl">
        <ScrollReveal delay={0.2}>
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground/80 pl-1">{t.contact.nameLbl}</label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-primary/20 border border-foreground/10 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-transparent transition-all placeholder:text-foreground/40"
                  placeholder={t.contact.namePh}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground/80 pl-1">{t.contact.emailLbl}</label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-primary/20 border border-foreground/10 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-transparent transition-all placeholder:text-foreground/40"
                  placeholder={t.contact.emailPh}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-foreground/80 pl-1">{t.contact.messageLbl}</label>
              <textarea
                id="message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-primary/20 border border-foreground/10 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-transparent transition-all resize-none placeholder:text-foreground/40"
                placeholder={t.contact.messagePh}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-300 ${
                submitted 
                  ? 'bg-accent/20 text-accent border border-accent/50 group'
                  : 'bg-secondary text-white hover:bg-secondary/90 hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] disabled:opacity-70'
              }`}
            >
              {isSubmitting ? (
                <span className="animate-pulse">{t.contact.sending}</span>
              ) : submitted ? (
                <span>{t.contact.sent}</span>
              ) : (
                <>{t.contact.send} <Send size={18} /></>
              )}
            </button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
