import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-charcoal selection:bg-deepOrange selection:text-white">
      <Navbar />
      
      <HeroSection />
      
      <div className="relative z-10 bg-charcoal">
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
        
        <footer className="relative overflow-hidden border-t border-white/10 bg-charcoal py-20 text-center">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-deepOrange/20 via-charcoal to-charcoal opacity-50"></div>
          <div className="container mx-auto px-6">
            <h2 className="mb-8 font-heading text-5xl font-black uppercase tracking-tighter text-white md:text-8xl">
              SUNDRAM KESHRI
            </h2>
            <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
              <p className="text-white/50">
                © {new Date().getFullYear()} Sundram Keshri. Built with Next.js, Tailwind & Framer Motion.
              </p>
              <div className="flex gap-6 text-sm font-medium text-white/50">
                <a href="https://www.linkedin.com/in/sundram-keshri-387ba0386/" target="_blank" rel="noopener noreferrer" className="hover:text-deepOrange transition-colors">LinkedIn</a>
                <a href="https://github.com/sundram-kes07" target="_blank" rel="noopener noreferrer" className="hover:text-deepOrange transition-colors">GitHub</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
