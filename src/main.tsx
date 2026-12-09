import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// A quiet pointer for the curious. One line, no console noise beyond it.
console.log(
  '%c YH // TELEMETRY: Fools inspect the DOM. Ask the assistant about "doom". ',
  'background:#264112;color:#a8a79f;padding:4px 8px;border:1px solid #a8a79f;font-family:monospace;',
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
