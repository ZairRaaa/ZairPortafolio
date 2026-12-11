import { AppearanceControls } from '../components/layout/AppearanceControls.jsx';
import { weeks } from '../data/weeks.js';
import { useAppearance } from '../hooks/useAppearance.js';

const stages = [
  { id: 'fundamentos', title: 'Fundamentos de la web', from: 1, to: 4 },
  { id: 'frontend', title: 'Frontend con React', from: 5, to: 8 },
  { id: 'backend', title: 'Backend y datos', from: 9, to: 12 },
  { id: 'integracion', title: 'APIs, despliegue y proyecto final', from: 13, to: 15 },
];

const finalWeek = weeks.at(-1);

function WeekCard({ week }) {
  return (
    <li>
      <a className="notebook-week-card" href={week.path}>
        <span className="notebook-card-label">{week.label}<span aria-hidden="true">↗</span></span>
        <h3>{week.topic}</h3>
        <p>{week.description}</p>
      </a>
    </li>
  );
}

export function NotebookIndex() {
  const appearance = useAppearance();

  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <header className="header">
        <a className="brand" href="../../index.html" aria-label="Zair Ken, inicio">zk<span>.</span></a>
        <nav aria-label="Navegación principal">
          <a href="../../index.html">Portafolio</a>
          <a href="index.html" aria-current="page">Cuaderno<span className="nav-count">{weeks.length}</span></a>
        </nav>
        <AppearanceControls appearance={appearance} />
      </header>
      <main id="contenido" className="wrap">
        <nav className="breadcrumbs" aria-label="Ruta de la página">
          <a href="../../index.html">Portafolio</a><span aria-hidden="true">/</span><span aria-current="page">Cuaderno</span>
        </nav>
        <section className="week-hero notebook-index-hero" aria-labelledby="cuaderno-titulo">
          <div>
            <p className="eyebrow">DESARROLLO DE APLICACIONES WEB · 2026-II</p>
            <h1 id="cuaderno-titulo">Cuaderno de<br /><em>aprendizaje.</em></h1>
            <p className="hero-summary">{weeks.length} semanas de prácticas, evidencias y reflexiones. Desde entender cómo funciona la web hasta construir FIS Conecta, una bolsa de prácticas para Ingeniería de Sistemas de la UNCP.</p>
            <a className="week-cta" href="#semanas">Explorar las semanas <span aria-hidden="true">↘</span></a>
          </div>
          <a className="notebook-feature" href={finalWeek.path}>
            <span className="cover-label"><span>PROYECTO FINAL</span><span>{finalWeek.label}</span></span>
            <img src="semana-15/images/demo-historial.jpg" width="1280" height="720" alt="" />
            <span className="notebook-feature-caption"><strong>FIS Conecta</strong><span>Ver el proyecto <span aria-hidden="true">↗</span></span></span>
          </a>
        </section>
        <div id="semanas" className="notebook-stages">
          <nav className="notebook-stage-nav" aria-label="Etapas del cuaderno">
            {stages.map(stage => <a key={stage.id} href={'#' + stage.id}>{stage.title}</a>)}
          </nav>
          {stages.map(({ id, title, from, to }) => (
            <section className="notebook-stage" id={id} key={id} aria-labelledby={id + '-titulo'}>
              <div className="notebook-stage-heading">
                <h2 id={id + '-titulo'}>{title}</h2>
                <p>Semanas {weeks[from - 1].code}–{weeks[to - 1].code}</p>
              </div>
              <ol className="notebook-week-list" role="list" start={from}>
                {weeks.slice(from - 1, to).map(week => <WeekCard key={week.number} week={week} />)}
              </ol>
            </section>
          ))}
        </div>
      </main>
      <footer className="wrap footer">
        <a className="brand" href="../../index.html" aria-label="Zair Ken, inicio">zk<span>.</span></a>
        <p>Zair Ken Rojas Cerron<br /><span>Cuaderno de aprendizaje · UNCP</span></p>
        <a href="#contenido">Volver arriba ↑</a>
      </footer>
    </>
  );
}
