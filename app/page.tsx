import Particles from "./components/Particles/Particles";
import { AboutSection } from "./section/about";
import { ContactSection } from "./section/contact";
import { Header } from "./section/header";
import { HeroSection } from "./section/hero";
import { ProjectsSection } from "./section/project";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-light-background dark:bg-dark-background text-light-text dark:text-dark-text overflow-hidden">
      {/* LAPISAN 1: BACKGROUND ANIMASI */}
      <div className="absolute inset-0 z-0">
        <Particles 
          particleColors={['#ffffff', '#ffffff']}
          particleCount={5000}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={90}
          moveParticlesOnHover={false}
          alphaParticles={false}
          disableRotation={false}
      />
      </div>
      <Header/>
      <HeroSection/>
      <AboutSection/>
      <ProjectsSection/>
      <ContactSection/>
    </div>
  );
}
