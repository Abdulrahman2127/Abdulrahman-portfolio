import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { registerSW } from "virtual:pwa-register";

import { BrowserRouter } from "react-router-dom";

registerSW({ immediate: true });
const root = document.getElementById('root');
if (!root) throw new Error('Root element was not found');
createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
