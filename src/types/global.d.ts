declare global {
  interface Window {
    gtag?: (
      command: 'config' | 'event' | 'consent' | 'js',
      action: string | Date,
      params?: Record<string, string | number | boolean | undefined>
    ) => void;
    dataLayer?: unknown[];
  }
}

export {};
