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
import BackToTop from '@/components/BackToTop';
import CookieBanner from '@/components/CookieBanner';
import LegalModal from '@/components/LegalModal';
import WhatsAppModal from '@/components/WhatsAppModal';
import GrainBackground from '@/components/GrainBackground';
import ScrollProgress from '@/components/ScrollProgress';
import { ScrollProvider } from '@/context/ScrollContext';
import { PageTransitionProvider } from '@/components/PageTransition';

// Este componente é um Server Component orquestrador (Navbar e Hero estáticos para LCP rápido)
export default function Home() {
  return (
    <ScrollProvider>
      <PageTransitionProvider>
        <Preloader />
        <ScrollProgress />
        <GrainBackground />

        <div className="w-full min-h-screen opacity-100">
          <Navbar />
          <ChatWidget />
          <BackToTop />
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
      </PageTransitionProvider>
    </ScrollProvider>
  );
}
