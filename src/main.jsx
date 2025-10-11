import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/pretendard/index.css';
import './index.css';
import './styles/dashboard.css';
import './styles/visual-effects.css';
import './styles/readable-ui.css';
import './styles/pwa-mobile.css';
import App from './App.jsx';
import { AppProvider } from './contexts/AppContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AppProvider>
        <App />
      </AppProvider>
    </BrowserRouter>
  </StrictMode>,
);
