// Type declaration for gtag and dataLayer
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}

export type EventName = 
  | 'find_support_click'
  | 'consultation_start'
  | 'consultation_complete'
  | 'contact_submit'
  | 'phone_click'
  | 'email_click';

export const trackEvent = (eventName: EventName, params?: Record<string, any>) => {
  try {
    // Track via GA4
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', eventName, params);
    }
    
    // Track via GTM
    if (typeof window !== 'undefined' && window.dataLayer) {
      window.dataLayer.push({
        event: eventName,
        ...params
      });
    }
  } catch (error) {
    console.error('Error tracking event:', error);
  }
}
