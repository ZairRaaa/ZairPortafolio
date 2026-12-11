import { useRef } from 'react';
import { portraits } from '../../data/portraits.js';
import { useHeroMotion } from './useHeroMotion.js';

const heroTools = [
  { name: 'React', icon: 'react', tone: '#a8ecff' },
  { name: 'Django', icon: 'django', tone: '#a9e5c4' },
  { name: 'Python', icon: 'python', tone: '#ffe39b' },
  { name: 'PostgreSQL', icon: 'postgresql', tone: '#b2ccff' },
  { name: 'Power BI', icon: 'powerbi', tone: '#ffe475' },
  { name: 'Docker', icon: 'docker', tone: '#a9d8ff' },
];

function PortraitOrbit() {
  return (
    <svg className="profile-orbit" viewBox="0 0 520 600" data-depth="14" aria-hidden="true" focusable="false">
      <path className="profile-orbit-path" d="M22 432C50 326 177 143 354 64C446 24 509 39 501 117C489 225 382 434 190 523C75 577 22 568 22 485" />
      <circle className="profile-orbit-node" cx="354" cy="64" r="5" />
      <circle className="profile-orbit-node" cx="190" cy="523" r="3" />
      <path className="profile-orbit-cross" d="M354 46v36m-18-18h36M22 422v20m-10-10h20" />
    </svg>
  );
}

export function Hero() {
  const hero = useRef(null);
  const { paused, togglePaused, motionPaused, showPauseControl } = useHeroMotion(hero);
  const photo = portraits.intro;

  return (
    <section className="profile-hero wrap" id="inicio" aria-labelledby="hero-title" data-motion-paused={motionPaused ? '' : undefined} ref={hero}>
      <div className="profile-hero-main">
        <div className="profile-hero-copy">
          <p className="profile-eyebrow">ESTUDIANTE DE INGENIERÍA DE SISTEMAS · UNCP</p>
          <h1 id="hero-title">Zair Ken <span>Rojas Cerron</span></h1>
          <p className="profile-hero-statement">Desarrollo web, análisis de datos y automatización.</p>
          <p className="profile-hero-summary">He trabajado en una bolsa de prácticas para mi facultad y en herramientas para monitorear rutas de recolección en Chilca.</p>
          <div className="profile-hero-actions">
            <a className="profile-primary" href="#proyectos">Ver mis proyectos <span aria-hidden="true">↗</span></a>
            <a className="profile-secondary" href="#sobre-mi">Perfil profesional <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <figure className="profile-portrait">
          <div className="profile-portrait-frame">
            <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} fetchPriority="high" />
          </div>
          <PortraitOrbit />
          <figcaption><img src="assets/images/logos/Logo_uncp.webp" alt="" width="32" height="32" /><span><strong>Ingeniería de Sistemas</strong><small>UNCP · 9.º semestre</small></span></figcaption>
          <button className="profile-motion" type="button" aria-pressed={paused} hidden={!showPauseControl} onClick={togglePaused}>
            {paused ? 'Activar animación' : 'Pausar animación'}
          </button>
        </figure>
      </div>
      <ul className="profile-tech-strip" aria-label="Tecnologías utilizadas en mis proyectos">
        {heroTools.map(tool => (
          <li key={tool.name}>
            <span className="profile-tech-icon" style={{ '--tech-tone': tool.tone }}>
              <img src={`assets/images/herramientas/${tool.icon}.svg`} alt="" width="18" height="18" />
            </span>
            {tool.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
