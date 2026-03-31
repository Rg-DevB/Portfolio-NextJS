'use client';

import ScrollReveal from '@/components/ScrollReveal';

export default function Separator() {
  return (
    <div className="w-full flex justify-center py-8">
      <ScrollReveal>
        <div className="flex items-center space-x-4 opacity-40">
          <div className="h-[1px] w-16 md:w-32 bg-gradient-to-r from-transparent to-secondary/50" />
          <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
          <div className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
          <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
          <div className="h-[1px] w-16 md:w-32 bg-gradient-to-l from-transparent to-secondary/50" />
        </div>
      </ScrollReveal>
    </div>
  );
}
