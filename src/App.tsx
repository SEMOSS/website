import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EcosystemMarquee } from './components/EcosystemMarquee';
import { EnginesSection } from './components/EnginesSection';
import { AgentsMcpSection } from './components/AgentsMcpSection';
import { GovernanceSection } from './components/GovernanceSection';
import { SurfacesSection } from './components/SurfacesSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { QuickstartSection } from './components/QuickstartSection';
import { UseCasesSection } from './components/UseCasesSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Navbar />
      <main>
        <Hero />
        <EcosystemMarquee />
        <EnginesSection />
        <AgentsMcpSection />
        <GovernanceSection />
        <SurfacesSection />
        <ArchitectureSection />
        <QuickstartSection />
        <UseCasesSection />
      </main>
      <Footer />
    </div>
  );
}
