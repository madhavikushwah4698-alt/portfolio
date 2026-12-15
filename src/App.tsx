import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { CreativeWork } from './components/CreativeWork';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { CodingProfiles } from './components/CodingProfiles';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { InfoModal, type ModalPayload } from './components/InfoModal';

export function App() {
  const [activeModal, setActiveModal] = useState<ModalPayload | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFFFF] text-[#302B27] flex flex-col">
        <ScrollProgress />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#806B5B] focus:text-[#FFFFFF] focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <Navbar onOpenModal={setActiveModal} />

        <main id="main-content" className="flex-1">
          <Hero onOpenModal={setActiveModal} />
          <Skills />
          <Projects onOpenModal={setActiveModal} />
          <CreativeWork onOpenModal={setActiveModal} />
          <About />
          <Experience />
          <Education />
          <Certifications onOpenModal={setActiveModal} />
          <Achievements onOpenModal={setActiveModal} />
          <CodingProfiles onOpenModal={setActiveModal} />
          <Contact onOpenModal={setActiveModal} />
        </main>

        <Footer />

        <InfoModal
          modal={activeModal}
          onClose={() => setActiveModal(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
