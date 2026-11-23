import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { WeekTwelve } from '../pages/weeks/WeekTwelve.jsx';

hydrateRoot(document.getElementById('week-root'), <StrictMode><WeekTwelve /></StrictMode>);
