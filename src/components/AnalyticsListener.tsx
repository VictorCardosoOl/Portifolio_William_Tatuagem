'use client';

import { useEffect } from 'react';

export default function AnalyticsListener() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as Element | null)?.closest?.('[data-tracking]');
      if (!target) return;

      const rawEventName = target.getAttribute('data-tracking');
      if (!rawEventName) return;

      // Sanitização estrita do identificador de evento contra caracteres inválidos/injeção
      const sanitizedEvent = rawEventName.replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, 64);
      if (!sanitizedEvent) return;

      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        try {
          window.gtag('event', 'click', {
            event_category: 'engagement',
            event_label: sanitizedEvent,
          });
        } catch {
          // Falha de telemetria isolada para não interromper a UX
        }
      }
    };

    document.addEventListener('click', handleClick, { passive: true });
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return null;
}
