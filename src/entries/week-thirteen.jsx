import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { WeekThirteen } from '../pages/weeks/WeekThirteen.jsx';

hydrateRoot(document.getElementById('week-root'), <StrictMode><WeekThirteen /></StrictMode>);
