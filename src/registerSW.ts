// src/registerSW.ts

export const registerServiceWorker = async () => {
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js', {
        scope: '/',
      });

      if (registration.installing) {
        console.log('Service Worker installing');
      } else if (registration.waiting) {
        console.log('Service Worker installed');
      } else if (registration.active) {
        console.log('Service Worker active');
      }

      // registration이 undefined가 아닌 경우에만 scope 접근
      if (registration) {
        console.log('Service Worker registered with scope:', registration.scope);
      }
      
      return registration;
    } catch (error) {
      console.error('Service Worker registration failed:', error);
    }
  }
};