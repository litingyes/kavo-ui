import '@kavo-ui/tokens/css';
import '@kavo-ui/react/styles.css';
import './app.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';

const container = document.querySelector('#root');
if (!container) throw new Error('Missing #root container.');

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
