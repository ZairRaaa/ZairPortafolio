import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { Home } from './src/pages/Home.jsx';
import { NotebookIndex } from './src/pages/NotebookIndex.jsx';
import { WeekOne } from './src/pages/weeks/WeekOne.jsx';
import { WeekTwo } from './src/pages/weeks/WeekTwo.jsx';
import { WeekThree } from './src/pages/weeks/WeekThree.jsx';
import { WeekFour } from './src/pages/weeks/WeekFour.jsx';
import { WeekFive } from './src/pages/weeks/WeekFive.jsx';
import { WeekSix } from './src/pages/weeks/WeekSix.jsx';
import { WeekSeven } from './src/pages/weeks/WeekSeven.jsx';
import { WeekEight } from './src/pages/weeks/WeekEight.jsx';
import { WeekNine } from './src/pages/weeks/WeekNine.jsx';
import { WeekTen } from './src/pages/weeks/WeekTen.jsx';
import { WeekEleven } from './src/pages/weeks/WeekEleven.jsx';
import { WeekTwelve } from './src/pages/weeks/WeekTwelve.jsx';
import { WeekThirteen } from './src/pages/weeks/WeekThirteen.jsx';
import { WeekFourteen } from './src/pages/weeks/WeekFourteen.jsx';
import { PendingWeek } from './src/pages/weeks/PendingWeek.jsx';
import { weeks } from './src/data/weeks.js';
import { readFileSync } from 'node:fs';
import { pages, staticFiles, relativePath } from './scripts/site-files.mjs';

// Conserva los recursos usados por scripts clásicos y enlaces de las galerías.
// La lista de directorios es explícita: no publica Informacion, .git ni documentos internos.
function legacyAssets() {
  return {
    name: 'preserve-legacy-assets',
    generateBundle() {
      for (const path of staticFiles) {
        this.emitFile({ type: 'asset', fileName: relativePath(path), source: readFileSync(path) });
      }
    },
  };
}

const reactPages = {
  'index.html': { rootId: 'home-root', Component: Home },
  'pages/cuaderno/index.html': { rootId: 'notebook-root', Component: NotebookIndex },
  'pages/cuaderno/semana-01/index.html': { rootId: 'week-root', Component: WeekOne },
  'pages/cuaderno/semana-02/index.html': { rootId: 'week-root', Component: WeekTwo },
  'pages/cuaderno/semana-03/index.html': { rootId: 'week-root', Component: WeekThree },
  'pages/cuaderno/semana-04/index.html': { rootId: 'week-root', Component: WeekFour },
  'pages/cuaderno/semana-05/index.html': { rootId: 'week-root', Component: WeekFive },
  'pages/cuaderno/semana-06/index.html': { rootId: 'week-root', Component: WeekSix },
  'pages/cuaderno/semana-07/index.html': { rootId: 'week-root', Component: WeekSeven },
  'pages/cuaderno/semana-08/index.html': { rootId: 'week-root', Component: WeekEight },
  'pages/cuaderno/semana-09/index.html': { rootId: 'week-root', Component: WeekNine },
  'pages/cuaderno/semana-10/index.html': { rootId: 'week-root', Component: WeekTen },
  'pages/cuaderno/semana-11/index.html': { rootId: 'week-root', Component: WeekEleven },
  'pages/cuaderno/semana-12/index.html': { rootId: 'week-root', Component: WeekTwelve },
  'pages/cuaderno/semana-13/index.html': { rootId: 'week-root', Component: WeekThirteen },
  'pages/cuaderno/semana-14/index.html': { rootId: 'week-root', Component: WeekFourteen },
  ...Object.fromEntries(weeks.slice(14).map(week => [
    'pages/cuaderno/' + week.path,
    { rootId: 'week-root', Component: PendingWeek, props: { week } },
  ])),
};

function renderReactPages() {
  return {
    name: 'render-react-pages',
    transformIndexHtml(html, { filename }) {
      const page = reactPages[relativePath(filename)];
      if (!page) return;

      const marker = '<!-- ' + page.rootId + ' -->';
      if (!html.includes(marker)) throw new Error('Falta la raíz de ' + relativePath(filename));
      return html.replace(marker, () => renderToString(createElement(page.Component, page.props)));
    },
  };
}

export default defineConfig({
  base: '/ZairPortafolio/',
  publicDir: false,
  plugins: [react(), renderReactPages(), legacyAssets()],
  build: {
    rolldownOptions: { input: pages },
  },
});
