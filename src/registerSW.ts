import { Workbox } from 'workbox-window';

// Check if we're in a supported environment for service workers
const isServiceWorkerSupported = () => {
  // Check if we're in StackBlitz
  const isStackBlitz = window.location.hostname.includes('stackblitz');
  return 'serviceWorker' in navigator && !isStackBlitz && !import.meta.env.VITE_APP_DISABLE_SW;
};

// Register service worker
export const registerSW = () => {
  if (!isServiceWorkerSupported()) {
    console.log('Service Worker registration skipped - environment not supported');
    return;
  }

  const wb = new Workbox('/sw.js');
  
  wb.addEventListener('installed', (event) => {
    if (event.isUpdate) {
      if (confirm('New content available. Reload to update?')) {
        window.location.reload();
      }
    }
  });
  
  wb.addEventListener('waiting', () => {
    // A new service worker is waiting to activate
    if (confirm('New content available. Reload to update?')) {
      wb.messageSkipWaiting();
      window.location.reload();
    }
  });
  
  wb.register()
    .then((registration) => {
      console.log('Service Worker registered with scope:', registration.scope);
    })
    .catch((error) => {
      // Log a more specific message for StackBlitz environments
      if (error.toString().includes('StackBlitz')) {
        console.log('Service Worker registration skipped in StackBlitz environment');
      } else {
        console.error('Service Worker registration failed:', error);
      }
    });
};