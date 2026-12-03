import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import i18n from './i18n';
import './styles/index.css';
import { App } from './App';

const initialLocale = window.location.pathname.startsWith('/en') ? 'en' : 'hu';
if (i18n.language !== initialLocale) {
  void i18n.changeLanguage(initialLocale);
}

const rootElement = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Ha a build-idejű prerenderelt HTML már létezik a root elemben, hidratáljuk; egyébként frissen rendereljük.
if (rootElement.hasChildNodes() && !rootElement.innerHTML.includes('<!--ssr-outlet-->')) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
