import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { NotebookIndex } from '../pages/NotebookIndex.jsx';

hydrateRoot(document.getElementById('notebook-root'), <StrictMode><NotebookIndex /></StrictMode>);
