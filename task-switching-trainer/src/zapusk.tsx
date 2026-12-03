import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Prilozhenie } from './prilozhenie';
import './stili/trenazhyor.css';

createRoot(document.getElementById('koren')!).render(
  <StrictMode>
    <Prilozhenie />
  </StrictMode>,
);
