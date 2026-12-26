/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { About } from './components/About';
import { Contact } from './components/Contact';
import { Faq } from './components/Faq';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { FreeAudit } from './components/FreeAudit';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Industries } from './components/Industries';
import { Problems } from './components/Problems';
import { Process } from './components/Process';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { WhyWorkWithMe } from './components/WhyWorkWithMe';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#334155]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#FFC928] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B1630]"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <Problems />
        <Services />
        <Projects />
        <Industries />
        <Process />
        <FreeAudit />
        <WhyWorkWithMe />
        <About />
        <Faq />
        <Contact />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
