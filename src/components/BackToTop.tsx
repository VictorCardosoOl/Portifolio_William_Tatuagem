'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { useScroll } from '@/context/ScrollContext';
import { useCookieVisibility } from '@/hooks/useCookieVisibility';
import { Magnetic } from './ui/Magnetic';
import { EASE_EDITORIAL, shouldShowBackToTop } from '@/utils/motionTokens';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const { scrollTo } = useScroll();
  const cookieBannerVisible = useCookieVisibility();

  useEffect(() => {
    let ticking = false;
    const check = () => {
      setVisible(
        shouldShowBackToTop({
          scrollY: window.scrollY,
          innerHeight: window.innerHeight,
          scrollHeight: document.documentElement.scrollHeight,
          thresholdPx: 150,
        })
      );
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(check);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    check();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="back-to-top"
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: EASE_EDITORIAL } }}
          exit={{ opacity: 0, y: 14, scale: 0.92, transition: { duration: 0.28, ease: 'easeInOut' } }}
          className={`fixed right-7 z-[60] ${cookieBannerVisible ? 'bottom-44 md:bottom-24' : 'bottom-24'}`}
        >
          <Magnetic strength={0.3}>
            <button
              type="button"
              onClick={() => scrollTo(0, { duration: 1.5 })}
              aria-label="Voltar ao topo da página"
              data-testid="back-to-top-button"
              className="group w-12 h-12 rounded-full bg-white/90 backdrop-blur-md text-[#0B0B0C] border border-[#0B0B0C]/15 shadow-sm flex items-center justify-center hover:bg-[#0B0B0C] hover:text-white transition-all duration-300 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            >
              <ArrowUp
                size={18}
                strokeWidth={1.5}
                className="group-hover:-translate-y-1 transition-transform duration-300"
                aria-hidden="true"
              />
            </button>
          </Magnetic>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
