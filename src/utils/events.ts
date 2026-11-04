export interface AppEventMap {
  'open-whatsapp-modal': { contexto?: string; estilo?: string };
  'open-legal-modal': { tab?: 'privacy' | 'terms' };
  'cookie-banner-visibility': { visible: boolean };
}

export function dispatchAppEvent<K extends keyof AppEventMap>(
  eventName: K,
  detail: AppEventMap[K]
): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(eventName, { detail }));
}

export function subscribeAppEvent<K extends keyof AppEventMap>(
  eventName: K,
  handler: (detail: AppEventMap[K]) => void
): () => void {
  if (typeof window === 'undefined') return () => {};

  const listener = (event: Event) => {
    const customEvent = event as CustomEvent<AppEventMap[K]>;
    handler(customEvent.detail);
  };

  window.addEventListener(eventName, listener);
  return () => window.removeEventListener(eventName, listener);
}
