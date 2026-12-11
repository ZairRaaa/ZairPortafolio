import { Skills } from './Skills.jsx';

export function About() {
  return (
    <>
      <h2 className="profile-section-title">Perfil <em>profesional.</em></h2>
      <div className="profile-details-grid">
        <article className="profile-detail-card profile-detail-main">
          <p className="profile-eyebrow">SOFTWARE Y DATOS</p>
          <h3>De entender el problema a construir la solución.</h3>
          <p>Trabajo con Python y SQL para organizar datos e implementar controles. Uso Power BI y Excel para convertirlos en indicadores que un equipo pueda consultar. En desarrollo web me interesa conectar interfaces en React con APIs y bases de datos.</p>
        </article>
        <article className="profile-detail-card">
          <p className="profile-eyebrow">FORMACIÓN UNIVERSITARIA</p>
          <h3>Ingeniería de Sistemas</h3>
          <p>Universidad Nacional del Centro del Perú. Ingresé en 2022 y cursé el 9.º semestre en 2026-II.</p>
          <a href="#formacion">Ver formación <span aria-hidden="true">↗</span></a>
        </article>
        <article className="profile-detail-card">
          <p className="profile-eyebrow">PRÁCTICAS PREPROFESIONALES</p>
          <h3>Desarrollo y análisis de datos</h3>
          <p>Me interesan las oportunidades donde pueda programar, automatizar tareas y colaborar en equipo.</p>
          <p>Inglés básico · Chupaca, Junín</p>
        </article>
      </div>
      <Skills />
    </>
  );
}
