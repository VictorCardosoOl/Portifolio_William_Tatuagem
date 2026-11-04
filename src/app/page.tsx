/**
 * @file page.tsx - Home Page
 * @author Victor Cardoso <https://github.com/VictorCardosoOl>
 * @provenance vc_f7d89e2a_cunyha_77440146
 */
import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Portfolio from '@/components/Portfolio';
import Manifesto from '@/components/Manifesto';
import About from '@/components/About';

import CreativeProcess from '@/components/CreativeProcess';
import PreparationAndAftercare from '@/components/Preparation';
import FlashSection from '@/components/FlashSection';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import ChatWidget from '@/components/ChatWidget';
import CookieBanner from '@/components/CookieBanner';
import LegalModal from '@/components/LegalModal';
import WhatsAppModal from '@/components/WhatsAppModal';
import { ScrollProvider } from '@/context/ScrollContext';

// Este componente é um Server Component orquestrador
export default function Home() {
  return (
    <ScrollProvider>
      <Preloader />

      <div className="noise-bg" aria-hidden="true"></div>

      <div className="w-full min-h-screen opacity-100">
        <Navbar />
        <ChatWidget />
        <CookieBanner />
        <LegalModal />
        <WhatsAppModal />
        <main>
          <Hero />
          <Portfolio />
          <Manifesto />

          <CreativeProcess />
          <PreparationAndAftercare />
          <FlashSection />
          <About />
          <FAQ />
        </main>
        <Footer />
      </div>
    </ScrollProvider>
  );
}
