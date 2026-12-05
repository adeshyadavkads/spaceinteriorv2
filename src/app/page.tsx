import { Hero } from '@/components/sections/Hero/Hero';
import { StatsSection } from '@/components/sections/StatsSection/StatsSection';
import { BeliefSection } from '@/components/sections/BeliefSection/BeliefSection';
import { InnovationSection } from '@/components/sections/InnovationSection/InnovationSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection/ProjectsSection';
import { BuildShowcase } from '@/components/sections/BuildShowcase/BuildShowcase';

export default function HomePage() {
  return (
    <>
      {/* Hero Section with Video Animation Banner */}
      <Hero videoSrc="/logoloader.mp4" />

      {/* Stats & Design Showcase */}
      <StatsSection />

      {/* Philosophy / The Belief */}
      <BeliefSection />

      {/* Innovation Split Section */}
      <InnovationSection />

      {/* Recent Projects Grid */}
      <ProjectsSection />

      {/* Design & Build Case Showcase */}
      <BuildShowcase />
    </>
  );
}
