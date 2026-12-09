/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { JourneySection } from './components/JourneySection';
import { ToolboxSection } from './components/ToolboxSection';
import { FocusAndNumbersSection } from './components/FocusAndNumbersSection';
import { ContactSection } from './components/ContactSection';

export default function App() {
  const [messageModalOpen, setMessageModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1C1A17] paper-grain">
      <Navbar onOpenMessageModal={() => setMessageModalOpen(true)} />
      <main>
        <HeroSection onOpenMessageModal={() => setMessageModalOpen(true)} />
        <AboutSection />
        <ProjectsSection />
        <JourneySection />
        <ToolboxSection />
        <FocusAndNumbersSection />
        <ContactSection
          messageModalOpen={messageModalOpen}
          onOpenMessageModal={() => setMessageModalOpen(true)}
          onCloseMessageModal={() => setMessageModalOpen(false)}
        />
      </main>
    </div>
  );
}
