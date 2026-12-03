import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { WeekFourteen } from '../pages/weeks/WeekFourteen.jsx';

hydrateRoot(document.getElementById('week-root'), <StrictMode><WeekFourteen /></StrictMode>);
