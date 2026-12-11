import { projects } from '../../data/projects.js';

function ProjectCard({ project }) {
  return (
    <article className="portfolio-project" data-project={project.id}>
      <figure className="portfolio-project-image">
        <img src={project.image} alt="" width="1536" height="1024" loading="lazy" decoding="async" />
        <figcaption>Ilustración conceptual</figcaption>
      </figure>
      <div className="portfolio-project-copy">
        <p className="profile-eyebrow">{project.label} · {project.year}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="portfolio-project-tags" aria-label="Tecnologías y áreas">
          {project.tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
        <details>
          <summary>{project.role} <span aria-hidden="true">+</span></summary>
          <p>{project.contribution}</p>
        </details>
      </div>
    </article>
  );
}

function FeaturedProject() {
  return (
    <article className="portfolio-feature">
      <div className="portfolio-feature-copy">
        <p className="profile-eyebrow">PROYECTO FINAL · 2026</p>
        <h3>FIS Conecta</h3>
        <p>Una bolsa de prácticas para la facultad. Los estudiantes pueden buscar ofertas y seguir su postulación, mientras coordinación gestiona candidatos, entrevistas y convenios.</p>
        <p className="portfolio-feature-role"><strong>Mi aporte</strong> Adapté el prototipo de Figma y desarrollé la interfaz en React. Integré sus pantallas con la API de Django del equipo.</p>
        <div className="portfolio-feature-links">
          <a className="profile-primary" href="https://fisconecta-uncp.onrender.com/#/ingresar">Abrir el portal <span aria-hidden="true">↗</span></a>
          <a className="portfolio-code" href="https://github.com/ZairRaaa/FisConecta">
            <img src="assets/images/herramientas/github.svg" alt="" width="16" height="16" /> GitHub <span aria-hidden="true">↗</span>
          </a>
          <a className="portfolio-case" href="pages/cuaderno/semana-15/index.html">Ver el caso en el cuaderno <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <figure className="portfolio-feature-visual">
        <img src="pages/cuaderno/semana-15/images/demo-historial.jpg" alt="FIS Conecta muestra el historial y resultado de una postulación de demostración" width="1280" height="720" loading="lazy" decoding="async" />
      </figure>
    </article>
  );
}

export function Projects() {
  return (
    <>
      <h2 className="profile-section-title">Proyectos <em>seleccionados.</em></h2>
      <FeaturedProject />
      <div className="portfolio-project-grid">
        {projects.map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
    </>
  );
}
