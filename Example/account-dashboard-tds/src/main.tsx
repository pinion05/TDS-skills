import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { TDSMobileProvider } from '@toss/tds-mobile';
import './index.css';
import App from './App.tsx';

function getUserAgentVariables() {
  const ua = navigator.userAgent ?? '';
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const prefersDark = typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches;

  return {
    fontA11y: undefined,
    fontScale: 1,
    isAndroid,
    isIOS,
    colorPreference: prefersDark ? 'dark' : 'light',
    safeAreaBottomTransparency: undefined,
  } as const;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TDSMobileProvider userAgent={getUserAgentVariables()} resetGlobalCss>
      <App />
    </TDSMobileProvider>
  </StrictMode>,
);
