import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { WeekFifteen } from '../pages/weeks/WeekFifteen.jsx';

hydrateRoot(document.getElementById('week-root'), <StrictMode><WeekFifteen /></StrictMode>);
