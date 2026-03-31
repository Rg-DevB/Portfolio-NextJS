'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from 'next-themes';

const NAV_LINKS_MAP = [
  { key: 'about', href: '#about' },
  { key: 'projects', href: '#projects' },
  { key: 'skills', href: '#skills' },
  { key: 'education', href: '#education' },
  { key: 'experience', href: '#experience' },
  { key: 'contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const { t, language, setLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-4 glass shadow-lg border-b border-foreground/5' : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="text-2xl font-outfit font-bold tracking-tighter hover:text-secondary transition-colors"
        >
          JD<span className="text-secondary">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden xl:flex items-center space-x-6">
          {NAV_LINKS_MAP.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="text-sm font-medium text-foreground/80 hover:text-foreground hover:text-shadow-glow transition-all capitalize"
            >
              {t.nav[link.key as keyof typeof t.nav]}
            </a>
          ))}
          
          <div className="flex items-center space-x-3 border-l border-foreground/20 pl-6">
            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
              className="flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-secondary transition-colors"
              aria-label="Toggle language"
            >
              <Globe size={18} />
              <span className="uppercase">{language}</span>
            </button>
            
            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 text-foreground/80 hover:text-secondary transition-colors"
                aria-label="Toggle dark mode"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            )}

            <a
              href="#contact"
              className="px-5 py-2.5 bg-secondary text-white text-sm font-medium rounded-full shadow-[0_0_15px_rgba(99,102,241,0.5)] hover:shadow-[0_0_25px_rgba(99,102,241,0.8)] transition-all transform hover:-translate-y-0.5 ml-2"
            >
              {t.nav.letsTalk}
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="xl:hidden flex items-center space-x-4">
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="text-foreground/80 hover:text-secondary transition-colors"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          )}
          <button
            onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
            className="flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-secondary transition-colors"
          >
            <Globe size={20} />
          </button>
          <button
            className="text-foreground hover:text-secondary transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <div
        className={`fixed inset-0 bg-background/95 backdrop-blur-xl z-40 transition-transform duration-300 ease-in-out xl:hidden flex flex-col items-center justify-center space-y-8 ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <button
          className="absolute top-6 right-6 text-foreground hover:text-secondary"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X size={32} />
        </button>
        {NAV_LINKS_MAP.map((link) => (
          <a
            key={link.key}
            href={link.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl font-outfit font-semibold text-foreground hover:text-secondary transition-colors capitalize"
          >
            {t.nav[link.key as keyof typeof t.nav]}
          </a>
        ))}
      </div>
    </nav>
  );
}
