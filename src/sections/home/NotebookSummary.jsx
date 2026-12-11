import { useLayoutEffect, useRef } from 'react';
import { weeks } from '../../data/weeks.js';
import { observeReveal } from './reveal.js';

export function NotebookSummary() {
  const panel = useRef(null);

  useLayoutEffect(() => observeReveal([panel.current]), []);

  return (
    <div className="notebook-inner" ref={panel}>
      <div className="notebook-copy">
        <h2>Cuaderno de <em>aprendizaje.</em></h2>
        <p>Las prácticas de Desarrollo de Aplicaciones Web, desde los primeros ejercicios de HTML hasta FIS Conecta.</p>
        <a className="button light" href="pages/cuaderno/index.html">Abrir mi cuaderno <span aria-hidden="true">↗</span></a>
      </div>
      <div className="week-panel">
        <div className="week-panel-heading"><span>EL RECORRIDO</span><span>{weeks.length + ' SEMANAS'}</span></div>
        <div className="week-grid">
          {weeks.map(week => (
            <a key={week.number} href={'pages/cuaderno/' + week.path} aria-label={week.label + ' · ' + week.topic}>
              {week.code}<span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
