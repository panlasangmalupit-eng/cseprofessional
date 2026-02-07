import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Global Console Cleanup
// This overrides the default console methods to suppress excessive logging
// from dependencies, HMR, and other non-critical sources.
if (import.meta.env.PROD || true) { // Applied in Dev & Prod to silence "38 logs"
  const noop = () => {};
  const originalError = console.error;

  console.log = noop;
  console.info = noop;
  console.warn = noop;
  console.debug = noop;
  console.group = noop;
  console.groupCollapsed = noop;
  console.groupEnd = noop;
  
  // Optional: Filter errors if they are just warnings in disguise
  console.error = (...args) => {
    const isSuppressed = args.some((arg) => {
      if (typeof arg === 'string') {
        return (
          arg.includes('Cloud sync skipped') ||
          arg.includes('Network glitch') ||
          arg.includes('Firebase init failed') ||
          arg.includes('Failed to fetch announcements') ||
          arg.includes('auth/network-request-failed') ||
          arg.includes('ERR_NETWORK_IO_SUSPENDED') ||
          arg.includes('ERR_NETWORK_CHANGED')
        );
      }
      if (arg && typeof arg === 'object') {
        const msg = (arg as any).message || (arg as any).toString?.() || '';
        const code = (arg as any).code || '';
        return (
          msg.includes('auth/network-request-failed') ||
          msg.includes('Failed to fetch announcements') ||
          msg.includes('ERR_NETWORK_IO_SUSPENDED') ||
          msg.includes('ERR_NETWORK_CHANGED') ||
          code === 'auth/network-request-failed'
        );
      }
      return false;
    });
    if (isSuppressed) return;
    originalError(...args);
  };
}

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    registrations.forEach((registration) => registration.update());
  });
}
