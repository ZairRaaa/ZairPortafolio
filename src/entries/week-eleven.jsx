import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { WeekEleven } from '../pages/weeks/WeekEleven.jsx';

hydrateRoot(document.getElementById('week-root'), <StrictMode><WeekEleven /></StrictMode>);
