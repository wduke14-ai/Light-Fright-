/**
 * Light Fright Multi-Platform Target Detection & Runtime Isolation
 * 
 * Provides unified platform discovery across:
 * 1. Steam PC / Windows Desktop (Electron + Steamworks SDK)
 * 2. Amazon Fire TV (Capacitor Android Leanback + D-Pad Voice Remote)
 * 3. Amazon Fire Tablet (Capacitor Android + Touch HUD)
 * 4. Itch.io Android APK (Capacitor Android)
 * 5. Web Browser (Firebase Hosting & Itch.io HTML5)
 */

export const isElectron: boolean = 
  typeof window !== 'undefined' && 
  Boolean(
    (window as any).steamAPI?.isElectron ||
    (window as any).process?.type === 'renderer' ||
    (typeof navigator !== 'undefined' && navigator.userAgent.toLowerCase().includes('electron'))
  );

export const isCapacitor: boolean = 
  typeof window !== 'undefined' && 
  Boolean((window as any).Capacitor?.isNativePlatform?.());

const userAgentString: string =
  typeof navigator !== 'undefined' ? navigator.userAgent : '';

export const isFireTablet: boolean =
  /\bKF[A-Z0-9]+\b/i.test(userAgentString);

export const isTouchDevice: boolean = 
  typeof window !== 'undefined' && 
  ('ontouchstart' in window || (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0));

export const isFireTV: boolean = 
  typeof navigator !== 'undefined' && 
  !isFireTablet &&
  ((isCapacitor && !isTouchDevice) ||
   /\bAFT[A-Z0-9]*\b|FireTV|AmazonWebAppPlatform/i.test(userAgentString) ||
   (/Silk/i.test(userAgentString) && !isTouchDevice) ||
   (typeof window !== 'undefined' && Boolean((window as any).isFireTVDevice)));

export const isMobileOrTabletBrowser: boolean =
  /\bAndroid\b|\biPhone\b|\biPad\b|\biPod\b|\bMobile\b|\bSilk\b|\bKF[A-Z0-9]+\b/i.test(userAgentString);

export const supportsLocal2P: boolean =
  isElectron || (!isCapacitor && !isFireTV && !isMobileOrTabletBrowser);

export const isDesktopPC: boolean = 
  isElectron || (!isCapacitor && !isFireTV && !isTouchDevice);

export const isWeb: boolean = 
  !isElectron && !isCapacitor;
