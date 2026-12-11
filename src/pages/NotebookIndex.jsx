import { useState } from 'react';
import { AppearanceControls } from '../components/layout/AppearanceControls.jsx';
import { featuredProjects, notebookPreviews } from '../data/notebook-previews.js';
import { weeks } from '../data/weeks.js';
import { useAppearance } from '../hooks/useAppearance.js';

const stages = [
  { id: 'fundamentos', title: 'Fundamentos de la web', from: 1, to: 4 },
  { id: 'frontend', title: 'Frontend con React', from: 5, to: 8 },
  { id: 'backend', title: 'Backend y datos', from: 9, to: 12 },
  { id: 'integracion', title: 'APIs, despliegue y proyecto final', from: 13, to: 15 },
];

function ProjectShowcase({ interactive }) {
  const [selected, setSelected] = useState(0);
  const project = featuredProjects[selected];
  const week = weeks[project.week - 1];

  return (
    <div className="notebook-showcase">
      <div id="proyecto-destacado" className="showcase-stage" aria-live="polite">
        <div className="showcase-backdrop" aria-hidden="true">
          {featuredProjects.filter(item => item !== project).map(item => (
            <img key={item.name} {...item.image} alt="" decoding="async" />
          ))}
        </div>
        <a className="showcase-frame" href={week.path} key={project.name}>
          <span className="showcase-window">
            <span className="showcase-window-dots" aria-hidden="true"><i /><i /><i /></span>
            <span>{week.label}</span>
            <span aria-hidden="true">↗</span>
          </span>
          <img {...project.image} alt="" decoding="async" fetchPriority={selected === 0 ? 'high' : 'auto'} />
          <span className="showcase-caption"><strong>{project.name}</strong><span>Ver proyecto <span aria-hidden="true">↗</span></span></span>
        </a>
      </div>
      <div className="showcase-selector" role="group" aria-label="Elegir proyecto destacado">
        {featuredProjects.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={selected === index}
            aria-controls="proyecto-destacado"
            disabled={!interactive}
            onClick={() => setSelected(index)}
          >{item.name}</button>
        ))}
      </div>
    </div>
  );
}

function WeekCard({ week }) {
  const preview = notebookPreviews[week.number - 1];
  return (
    <li>
      <a className="notebook-week-card" href={week.path}>
        <div className="notebook-card-preview">
          <img {...preview} alt="" loading="lazy" decoding="async" />
        </div>
        <div className="notebook-card-copy">
          <span className="notebook-card-label">{week.label}<span className="notebook-card-arrow" aria-hidden="true">↗</span></span>
          <h3>{week.topic}</h3>
          <p>{week.description}</p>
        </div>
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
        <section className="notebook-index-hero" aria-labelledby="cuaderno-titulo">
          <div className="notebook-hero-copy">
            <p className="eyebrow">DESARROLLO DE APLICACIONES WEB · 2026-II</p>
            <h1 id="cuaderno-titulo">Cuaderno de <em>aprendizaje.</em></h1>
            <p className="hero-summary">{weeks.length} semanas de prácticas y proyectos en la UNCP. Desde mi primera página web hasta FIS Conecta, la bolsa de prácticas que construimos para la facultad.</p>
            <a className="week-cta" href="#semanas">Explorar el cuaderno <span aria-hidden="true">↘</span></a>
          </div>
          <ProjectShowcase interactive={Boolean(appearance)} />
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
