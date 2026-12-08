import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SolutionsSection, type PersonaId } from './components/SolutionsSection';
import { PlatformSection } from './components/PlatformSection';
import { SecuritySection } from './components/SecuritySection';
import { UseCasesSection } from './components/UseCasesSection';
import { DevelopersSection } from './components/DevelopersSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activePersona, setActivePersona] = useState<PersonaId>('ciso');

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Navbar />
      <main>
        <Hero />
        <SolutionsSection activePersona={activePersona} onSelectPersona={setActivePersona} />
        <PlatformSection />
        <SecuritySection />
        <UseCasesSection />
        <DevelopersSection />
      </main>
      <Footer onSelectPersona={setActivePersona} />
    </div>
  );
}
