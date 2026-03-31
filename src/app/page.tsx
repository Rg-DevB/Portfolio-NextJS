import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import Education from '@/components/sections/Education';
import Experience from '@/components/sections/Experience';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <div className="bg-background">
        <About />
      </div>
      
      <div className="bg-primary/5">
        <Projects />
      </div>
      
      <div className="bg-background">
        <Skills />
      </div>
      
      <div className="bg-primary/5 border-y border-foreground/5 shadow-inner">
        <Education />
      </div>
      
      <div className="bg-background">
        <Experience />
      </div>
      
      <div className="bg-primary/10 border-t border-foreground/5 inner-shadow">
        <Contact />
      </div>
    </div>
  );
}
