'use client';

import { useState, useEffect } from 'react';
import { Settings, Palette, Check } from 'lucide-react';
import { useTheme } from 'next-themes';

const THEMES = [
  { id: 'indigo', name: 'Indigo', hex: '#6366F1' },
  { id: 'emerald', name: 'Emerald', hex: '#10B981' },
  { id: 'rose', name: 'Rose', hex: '#F43F5E' },
  { id: 'amber', name: 'Amber', hex: '#F59E0B' },
  { id: 'cyan', name: 'Cyan', hex: '#06B6D4' },
];

export default function ThemeSettings() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeColor, setActiveColor] = useState(THEMES[0].hex);
  const { theme } = useTheme();

  // Apply CSS Custom Properties globally when a color changes
  useEffect(() => {
    const savedColor = localStorage.getItem('themeColor') || THEMES[0].hex;
    setActiveColor(savedColor);
    document.documentElement.style.setProperty('--secondary', savedColor);
    
    // Auto-derive a complimentary accent color by rotating hue or adjusting brightness
    // For simplicity, we keep accent as is, but we could make the theme deeply dynamic.
  }, []);

  const changeColor = (hex: string) => {
    setActiveColor(hex);
    document.documentElement.style.setProperty('--secondary', hex);
    localStorage.setItem('themeColor', hex);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Panel */}
      <div 
        className={`mb-4 bg-background border border-foreground/10 rounded-2xl shadow-2xl p-5 w-64 transition-all duration-300 origin-bottom-right ${
          isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-2 mb-4 border-b border-foreground/10 pb-3">
          <Palette size={18} className="text-secondary" />
          <h4 className="font-outfit font-semibold text-foreground">Theme Settings</h4>
        </div>
        
        <p className="text-xs text-foreground/60 mb-3">Primary Accent Color</p>
        <div className="flex flex-wrap gap-3">
          {THEMES.map((themeOption) => (
            <button
              key={themeOption.id}
              onClick={() => changeColor(themeOption.hex)}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-110 ${
                activeColor === themeOption.hex ? 'ring-2 ring-offset-2 ring-foreground ring-offset-background' : ''
              }`}
              style={{ backgroundColor: themeOption.hex }}
              aria-label={`Select ${themeOption.name} theme`}
            >
              {activeColor === themeOption.hex && <Check size={14} className="text-white" />}
            </button>
          ))}
        </div>
        
        <button 
          onClick={() => {
            changeColor('#6366F1'); // Reset to default App secondary color
            document.documentElement.style.removeProperty('--secondary');
            localStorage.removeItem('themeColor');
          }}
          className="mt-6 text-xs text-foreground/50 hover:text-foreground transition-colors w-full text-center"
        >
          Reset to default
        </button>
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-secondary text-white shadow-[0_0_20px_rgba(var(--secondary-rgb),0.5)] flex items-center justify-center hover:scale-110 transition-transform relative"
        style={{
          boxShadow: `0 0 20px ${activeColor}80`,
          backgroundColor: activeColor,
        }}
        aria-label="Settings"
      >
        <Settings className={`w-6 h-6 transition-transform duration-500 ${isOpen ? 'rotate-90' : 'animate-[spin_4s_linear_infinite]'}`} />
      </button>

    </div>
  );
}
