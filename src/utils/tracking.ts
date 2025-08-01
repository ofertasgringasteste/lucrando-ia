// Facebook Pixel and Conversion API Tracking System
declare global {
  interface Window {
    fbq: any;
    _fbq: any;
    utmify: any;
  }
}

export interface FacebookConfig {
  pixelId: string;
  accessToken: string;
}

export interface TrackingEvent {
  eventName: string;
  parameters?: Record<string, any>;
  customData?: Record<string, any>;
  userData?: {
    email?: string;
    phone?: string;
    firstName?: string;
    lastName?: string;
    city?: string;
    state?: string;
    country?: string;
    zipCode?: string;
  };
}

export interface UTMData {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  utm_id?: string;
  fbclid?: string;
  gclid?: string;
}

class FacebookTracking {
  private config: FacebookConfig;
  private isInitialized = false;
  private eventQueue: TrackingEvent[] = [];

  constructor(config: FacebookConfig) {
    this.config = config;
  }

  // Initialize Facebook Pixel
  initializePixel(): void {
    if (this.isInitialized || typeof window === 'undefined') return;

    // Load Facebook Pixel
    (function(f: any, b: any, e: any, v: any, n?: any, t?: any, s?: any) {
      if (f.fbq) return;
      n = f.fbq = function() {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

    // Initialize pixel
    window.fbq('init', this.config.pixelId);
    window.fbq('track', 'PageView');

    // Enable advanced matching
    window.fbq('init', this.config.pixelId, {
      em: 'auto', // Email matching
      ph: 'auto', // Phone matching
      fn: 'auto', // First name matching
      ln: 'auto', // Last name matching
      db: 'auto', // Date of birth matching
      ge: 'auto', // Gender matching
      ct: 'auto', // City matching
      st: 'auto', // State matching
      zp: 'auto', // Zip code matching
      country: 'auto' // Country matching
    });

    this.isInitialized = true;

    // Process queued events
    this.processEventQueue();
  }

  // Track standard events
  trackEvent(event: TrackingEvent): void {
    if (!this.isInitialized) {
      this.eventQueue.push(event);
      return;
    }

    try {
      // Track with Facebook Pixel
      if (event.parameters) {
        window.fbq('track', event.eventName, event.parameters);
      } else {
        window.fbq('track', event.eventName);
      }

      // Send to Conversion API
      this.sendToConversionAPI(event);
    } catch (error) {
      console.error('Error tracking event:', error);
    }
  }

  // Track custom events
  trackCustomEvent(eventName: string, parameters?: Record<string, any>): void {
    this.trackEvent({
      eventName,
      parameters,
      customData: {
        ...parameters,
        event_source_url: window.location.href,
        utm_data: this.getUTMData()
      }
    });
  }

  // Send to Facebook Conversion API
  private async sendToConversionAPI(event: TrackingEvent): Promise<void> {
    try {
      const payload = {
        event_name: event.eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_source_url: window.location.href,
        action_source: 'website',
        user_data: {
          client_ip_address: await this.getClientIP(),
          client_user_agent: navigator.userAgent,
          fbc: this.getFBC(),
          fbp: this.getFBP(),
          ...event.userData
        },
        custom_data: {
          ...event.customData,
          utm_data: this.getUTMData(),
          page_title: document.title,
          referrer: document.referrer
        }
      };

      // Log the conversion data for debugging
      console.log('Facebook Conversion API Event:', payload);
      
      // Note: In production, implement a proper backend endpoint
      // For now, the pixel tracking is sufficient
    } catch (error) {
      console.error('Error preparing conversion data:', error);
    }
  }

  // Get Facebook Browser Pixel
  private getFBP(): string | null {
    const fbp = document.cookie.split(';').find(c => c.trim().startsWith('_fbp='));
    return fbp ? fbp.split('=')[1] : null;
  }

  // Get Facebook Click ID
  private getFBC(): string | null {
    const fbc = document.cookie.split(';').find(c => c.trim().startsWith('_fbc='));
    if (fbc) return fbc.split('=')[1];
    
    // Check URL for fbclid
    const urlParams = new URLSearchParams(window.location.search);
    const fbclid = urlParams.get('fbclid');
    if (fbclid) {
      const timestamp = Math.floor(Date.now() / 1000);
      return `fb.1.${timestamp}.${fbclid}`;
    }
    
    return null;
  }

  // Get client IP (simplified - in production use a service)
  private async getClientIP(): Promise<string> {
    try {
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      return data.ip;
    } catch {
      return '';
    }
  }

  // Get UTM parameters
  private getUTMData(): UTMData {
    const urlParams = new URLSearchParams(window.location.search);
    const stored = localStorage.getItem('utm_data');
    const storedData = stored ? JSON.parse(stored) : {};
    
    return {
      utm_source: urlParams.get('utm_source') || storedData.utm_source,
      utm_medium: urlParams.get('utm_medium') || storedData.utm_medium,
      utm_campaign: urlParams.get('utm_campaign') || storedData.utm_campaign,
      utm_term: urlParams.get('utm_term') || storedData.utm_term,
      utm_content: urlParams.get('utm_content') || storedData.utm_content,
      utm_id: urlParams.get('utm_id') || storedData.utm_id,
      fbclid: urlParams.get('fbclid') || storedData.fbclid,
      gclid: urlParams.get('gclid') || storedData.gclid
    };
  }

  // Process queued events
  private processEventQueue(): void {
    while (this.eventQueue.length > 0) {
      const event = this.eventQueue.shift();
      if (event) {
        this.trackEvent(event);
      }
    }
  }
}

// UTM Management
export class UTMManager {
  private static instance: UTMManager;
  private utmData: UTMData = {};

  static getInstance(): UTMManager {
    if (!UTMManager.instance) {
      UTMManager.instance = new UTMManager();
    }
    return UTMManager.instance;
  }

  // Capture and store UTM parameters
  captureUTMs(): void {
    if (typeof window === 'undefined') return;

    const urlParams = new URLSearchParams(window.location.search);
    const utmParams: UTMData = {};

    // Capture all UTM parameters
    const paramNames = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id', 'fbclid', 'gclid'];
    
    paramNames.forEach(param => {
      const value = urlParams.get(param);
      if (value) {
        utmParams[param as keyof UTMData] = value;
      }
    });

    // Merge with existing data (new params override old ones)
    const existingData = this.getStoredUTMs();
    this.utmData = { ...existingData, ...utmParams };

    // Store in localStorage
    if (Object.keys(utmParams).length > 0) {
      localStorage.setItem('utm_data', JSON.stringify(this.utmData));
      
      // Also store in sessionStorage for session-based tracking
      sessionStorage.setItem('utm_data', JSON.stringify(this.utmData));
    }
  }

  // Get stored UTM data
  getStoredUTMs(): UTMData {
    if (typeof window === 'undefined') return {};

    try {
      const stored = localStorage.getItem('utm_data');
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  }

  // Get current UTM data
  getCurrentUTMs(): UTMData {
    return { ...this.utmData };
  }

  // Add UTM parameters to URL
  addUTMsToUrl(url: string): string {
    const utmData = this.getCurrentUTMs();
    const urlObj = new URL(url, window.location.origin);
    
    Object.entries(utmData).forEach(([key, value]) => {
      if (value) {
        urlObj.searchParams.set(key, value);
      }
    });
    
    return urlObj.toString();
  }

  // Clear UTM data
  clearUTMs(): void {
    this.utmData = {};
    localStorage.removeItem('utm_data');
    sessionStorage.removeItem('utm_data');
  }
}

// Main tracking instance
export const facebookTracking = new FacebookTracking({
  pixelId: '1513440706114367',
  accessToken: 'EAARAixYN78IBPAcSDND6Aludw28V3a6RTZCQ3vvHZCwbzTbgZAWgKFX0B6GBjMujZCGNS1i9BNNWnr7Rc8ObwwjoWxTksyQZBMLbD5i8kuw7AH3xfGZAnPZCRgZBHSy3VgUIGoTTZCGR3XZAh4TM1QUW6gSjBWFpu4KBagzdB16ObHw9cc7XHXU2ZAXhMi14RKlZCuhY7gZDZD'
});

export const utmManager = UTMManager.getInstance();

// Helper functions for common events
export const trackingEvents = {
  // Landing page events
  pageView: (pageName: string) => {
    facebookTracking.trackCustomEvent('PageView', {
      page_name: pageName,
      timestamp: new Date().toISOString()
    });
  },

  // Quiz events
  quizStarted: (userName?: string) => {
    facebookTracking.trackCustomEvent('QuizStarted', {
      user_name: userName,
      timestamp: new Date().toISOString()
    });
  },

  quizQuestionAnswered: (questionId: string, answer: string, questionNumber: number) => {
    facebookTracking.trackCustomEvent('QuizQuestionAnswered', {
      question_id: questionId,
      answer: answer,
      question_number: questionNumber,
      timestamp: new Date().toISOString()
    });
  },

  quizCompleted: (result: any, userName: string) => {
    facebookTracking.trackCustomEvent('QuizCompleted', {
      user_name: userName,
      result_profile: result.profile,
      success_probability: result.successProbability,
      monthly_potential: result.monthlyPotential,
      timestamp: new Date().toISOString()
    });
  },

  // Sales events
  viewContent: (contentName: string, value?: number) => {
    facebookTracking.trackEvent({
      eventName: 'ViewContent',
      parameters: {
        content_name: contentName,
        content_type: 'product',
        value: value || 6.99,
        currency: 'USD'
      }
    });
  },

  addToCart: (value: number = 6.99) => {
    facebookTracking.trackEvent({
      eventName: 'AddToCart',
      parameters: {
        content_type: 'product',
        content_name: 'Guía IA Personalizada',
        value: value,
        currency: 'USD'
      }
    });
  },

  initiateCheckout: (value: number = 6.99) => {
    facebookTracking.trackEvent({
      eventName: 'InitiateCheckout',
      parameters: {
        content_type: 'product',
        content_name: 'Guía IA Personalizada',
        value: value,
        currency: 'USD',
        num_items: 1
      }
    });
  },

  purchase: (value: number = 6.99, orderId?: string) => {
    facebookTracking.trackEvent({
      eventName: 'Purchase',
      parameters: {
        content_type: 'product',
        content_name: 'Guía IA Personalizada',
        value: value,
        currency: 'USD',
        order_id: orderId || `order_${Date.now()}`
      }
    });
  },

  // Custom events
  ctaClick: (ctaName: string, location: string) => {
    facebookTracking.trackCustomEvent('CTAClick', {
      cta_name: ctaName,
      location: location,
      timestamp: new Date().toISOString()
    });
  },

  leadGenerated: (userName: string, email?: string) => {
    facebookTracking.trackEvent({
      eventName: 'Lead',
      parameters: {
        content_name: 'Quiz Lead',
        value: 6.99,
        currency: 'USD'
      },
      userData: {
        firstName: userName,
        email: email
      }
    });
  }
};

// Initialize tracking
export const initializeTracking = () => {
  if (typeof window !== 'undefined') {
    // Capture UTMs
    utmManager.captureUTMs();
    
    // Initialize Facebook Pixel
    facebookTracking.initializePixel();
    
    // Track initial page view
    trackingEvents.pageView(window.location.pathname);
  }
}; 