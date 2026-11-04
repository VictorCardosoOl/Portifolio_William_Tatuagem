'use client';

import { useState, useEffect } from 'react';
import { subscribeAppEvent } from '@/utils/events';

/**
 * Hook utilitário para escutar visibilidade de banners/modais de cookie
 * de forma fortemente tipada e com limpeza automática de listeners.
 */
export function useCookieVisibility(): boolean {
  const [cookieBannerVisible, setCookieBannerVisible] = useState(false);

  useEffect(() => {
    return subscribeAppEvent('cookie-banner-visibility', (detail) => {
      setCookieBannerVisible(Boolean(detail?.visible));
    });
  }, []);

  return cookieBannerVisible;
}
