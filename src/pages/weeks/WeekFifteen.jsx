import { EvidenceGallery } from '../../components/gallery/EvidenceGallery.jsx';
import { EvidenceViewer } from '../../components/gallery/EvidenceViewer.jsx';
import { WeekLayout } from '../../components/notebook/WeekLayout.jsx';
import { weekFifteenEvidence } from '../../data/week-fifteen-evidence.js';
import { weeks } from '../../data/weeks.js';

const week = weeks[14];
const sections = [
  { id: 'recorrido', label: '01 · El proyecto final' },
  { id: 'arquitectura', label: '02 · Interfaz y API' },
  { id: 'roles', label: '03 · Estudiante y coordinación' },
  { id: 'postulacion', label: '04 · De la oferta al resultado' },
  { id: 'seguimiento', label: '05 · Entrevistas y convenios' },
  { id: 'empleabilidad', label: '06 · Seguimiento de egresados' },
  { id: 'reflexion', label: '07 · Cierre del cuaderno' },
];

function WeekHero() {
  return (
    <section className="week-hero" aria-labelledby="week-title">
      <div>
        <p className="eyebrow">PROYECTO FINAL / SEMANA 15</p>
        <h1 id="week-title">FIS Conecta.<br /><em>De la oferta a la práctica.</em></h1>
        <p className="hero-summary">Una bolsa de prácticas para Ingeniería de Sistemas de la UNCP. El portal reúne convocatorias, perfiles técnicos y trámites para que estudiantes y coordinación puedan seguir el mismo proceso desde sus respectivos roles.</p>
        <a className="week-cta" href="#recorrido">Explorar el proyecto <span aria-hidden="true">↘</span></a>
        <div className="topic-tags"><span>React y Tailwind</span><span>Django REST y PostgreSQL</span><span>Docker y Render</span></div>
      </div>
      <figure className="project-cover">
        <div className="cover-label"><span>BOLSA DE PRÁCTICAS PREPROFESIONALES</span><span>15 / 15</span></div>
        <img src="images/demo-historial.jpg" alt="FIS Conecta muestra una candidatura ficticia seleccionada con su historial de estados" width="1280" height="720" />
        <figcaption className="cover-caption"><span>FIS Conecta · Proyecto final<br /><strong>El resultado visible para el estudiante.</strong></span><span aria-hidden="true">{'{15}'}</span></figcaption>
      </figure>
    </section>
  );
}

function EvidenceBlock({ images }) {
  const count = images.length;
  return (
    <>
      <div className="evidence-heading">
        <h3>El trabajo en imágenes.</h3>
        <p>{count === 1 ? 'Abre la captura para verla ampliada.' : `${count} evidencias. Abre una y recorre la galería con las flechas.`}</p>
      </div>
      <EvidenceGallery images={images} compact />
    </>
  );
}

export function WeekFifteen() {
  return (
    <EvidenceViewer>
      <WeekLayout
        week={week}
        title="FIS Conecta, proyecto final"
        hero={<WeekHero />}
        sections={sections}
        indexNote={<>Publicar una oportunidad.<br />Revisar una candidatura.<br />Hacer visible el resultado.</>}
      >
        <section className="lesson" id="recorrido">
          <span className="section-marker">01 / EL PROYECTO FINAL · <time dateTime="2026-12-07">7 DE DICIEMBRE</time></span>
          <h2>Una bolsa de prácticas<br /><em>para la facultad.</em></h2>
          <p className="section-lead">FIS Conecta responde al caso 16 del curso, Bolsa de Prácticas Preprofesionales y Seguimiento de Egresados. El objetivo es reunir en un portal las ofertas, la postulación y el seguimiento de cada trámite de la Facultad de Ingeniería de Sistemas.</p>
          <nav className="project-directory" aria-label="Enlaces de FIS Conecta">
            <a className="repo-link" href="https://github.com/ZairRaaa/FisConecta">
              <strong>Ver código en GitHub</strong><span aria-hidden="true">↗</span>
            </a>
            <a className="repo-link" href="https://fisconecta-uncp.onrender.com/#/ingresar">
              <strong>Abrir el portal de FIS Conecta</strong><span aria-hidden="true">↗</span>
            </a>
          </nav>
          <div className="project-directory">
            <a href="#arquitectura"><span>IMPLEMENTACIÓN</span><h3>Interfaz y API ↗</h3><p>Cómo se integraron React, Django REST y PostgreSQL.</p></a>
            <a href="#postulacion"><span>CASO DE EVALUACIÓN</span><h3>Una postulación completa ↗</h3><p>La misma convocatoria vista desde los dos roles.</p></a>
            <a href="#empleabilidad"><span>SEGUIMIENTO</span><h3>Empleabilidad ↗</h3><p>Indicadores de egreso por especialidad y periodo.</p></a>
          </div>
          <aside className="context-note"><strong>Mi aporte al equipo</strong><p>En el reparto del trabajo, me encargué del frontend y Richard Favio Asturimac Medina del backend. Adapté el prototipo de Figma a una aplicación navegable y en la exposición presenté las reglas de la API, la validación y el recorrido de postulación con ambos roles.</p></aside>
          <p className="source-note">La entrada reúne ocho imágenes del informe del proyecto y seis capturas nuevas del recorrido local con datos ficticios del <time dateTime="2026-12-10">10 de diciembre de 2026</time>.</p>
        </section>
        <section className="lesson" id="arquitectura">
          <span className="section-marker">02 / INTERFAZ Y API</span>
          <h2>Una interfaz por rol.<br /><em>Reglas compartidas en el servidor.</em></h2>
          <p className="section-lead">React organiza las pantallas como una SPA. React Router controla la navegación y Tailwind ayuda a componer formularios, tarjetas y tablas. Django REST Framework expone los recursos bajo <code>/api/v1/</code> y Swagger permite consultar el contrato de la API.</p>
          <div className="concept-grid">
            <article><h3>Una sesión para cada rol</h3><p>El portal usa JWT y el registro de estudiantes requiere un correo de la UNCP. Django verifica el rol y los permisos de cada operación. Por ejemplo, coordinación puede publicar una oferta y actualizar una candidatura, mientras cada estudiante puede consultar sus propios trámites.</p></article>
            <article><h3>Una URL para la aplicación</h3><p>El Dockerfile compila React con Vite y empaqueta el resultado junto con Django. El despliegue descrito en el informe usa Render y PostgreSQL. La configuración del servidor conserva los documentos en la base de datos y limita su descarga al propietario o a coordinación.</p></article>
          </div>
          <EvidenceBlock images={weekFifteenEvidence.arquitectura} />
        </section>
        <section className="lesson" id="roles">
          <span className="section-marker">03 / ESTUDIANTE Y COORDINACIÓN</span>
          <h2>Preparar un perfil.<br /><em>Gestionar una convocatoria.</em></h2>
          <div className="concept-grid">
            <article><h3>Estudiante</h3><p>Completa el perfil técnico, consulta ofertas por área, modalidad o ubicación y sigue sus postulaciones. Para postular, la API requiere código de estudiante, ciclo, promedio, un enlace de GitHub guardado y al menos tres tecnologías. El CV, los intereses y la disponibilidad completan el perfil.</p></article>
            <article><h3>Coordinación FIS</h3><p>Registra empresas, prepara ofertas, revisa perfiles y toma decisiones sobre las candidaturas. La vista previa muestra cómo quedará la convocatoria en el catálogo. La publicación requiere una empresa activa, plazo vigente, funciones y requisitos.</p></article>
          </div>
          <EvidenceBlock images={weekFifteenEvidence.perfiles} />
        </section>
        <section className="lesson" id="postulacion">
          <span className="section-marker">04 / DE LA OFERTA AL RESULTADO</span>
          <h2>Una convocatoria.<br /><em>Dos vistas del mismo proceso.</em></h2>
          <p className="section-lead">En la demo local publiqué «Práctica de desarrollo backend (Demo)» desde coordinación. Cambié al rol estudiante, encontré la oferta con el buscador y envié la postulación. Después revisé la candidatura desde coordinación y guardé el estado Seleccionado.</p>
          <ol className="request-flow" aria-label="Flujo de postulación demostrado">
            <li>Publicar oferta</li><li>Encontrar la convocatoria</li><li>Enviar postulación</li><li>Revisar y seleccionar</li><li>Consultar el historial</li>
          </ol>
          <aside className="context-note"><strong>El historial conserva lo que ocurrió</strong><p>Al regresar al rol estudiante, el detalle mostró Enviada y Seleccionado en el historial. En la API, cada postulación conserva una copia del perfil presentado y solo se admite una candidatura por estudiante y oferta.</p></aside>
          <EvidenceBlock images={weekFifteenEvidence.postulacion} />
        </section>
        <section className="lesson" id="seguimiento">
          <span className="section-marker">05 / ENTREVISTAS Y CONVENIOS</span>
          <h2>Después de postular,<br /><em>el trámite sigue.</em></h2>
          <p className="section-lead">El informe muestra cómo continúa el proceso con entrevistas, propuestas y convenios. Los avisos dentro del portal indican qué cambió y enlazan al trámite que requiere atención.</p>
          <div className="concept-grid">
            <article><h3>Coordinar una entrevista</h3><p>Coordinación programa la fecha y la modalidad. Según el estado, el estudiante puede confirmar su asistencia, solicitar otro horario o descargar el evento para su calendario.</p></article>
            <article><h3>Revisar los documentos del convenio</h3><p>Al aceptar una propuesta se crea un borrador de convenio. El estudiante adjunta sus documentos y coordinación revisa requisitos, registra observaciones y decide la aprobación.</p></article>
          </div>
          <EvidenceBlock images={weekFifteenEvidence.seguimiento} />
        </section>
        <section className="lesson" id="empleabilidad">
          <span className="section-marker">06 / SEGUIMIENTO DE EGRESADOS</span>
          <h2>Mirar más allá<br /><em>de la primera postulación.</em></h2>
          <p className="section-lead">El módulo de empleabilidad permite importar registros CSV y filtrar por especialidad o periodo. Muestra el total de registros incluidos, cuántos egresados trabajan, su proporción y el tiempo promedio hasta el primer empleo entre quienes cuentan con ese dato.</p>
          <p className="source-note">La captura del informe usa 120 registros ficticios para ilustrar los cálculos y filtros.</p>
          <EvidenceBlock images={weekFifteenEvidence.reportes} />
        </section>
        <section className="lesson" id="reflexion">
          <span className="section-marker">07 / CIERRE DEL CUADERNO</span>
          <h2>Lo aprendido<br /><em>en un recorrido completo.</em></h2>
          <p className="section-lead">Esta práctica reunió componentes de React, formularios, validación, permisos y un contrato REST. El informe registra el recorrido completo mediante la API. Al preparar esta entrada, repetí el flujo de los dos roles en la demo del navegador y las 61 pruebas de Django pasaron en una copia local con SQLite temporal.</p>
          <div className="reflection-grid">
            <article><h3>Diseñar para la siguiente decisión</h3><p>Una oferta necesita condiciones que se puedan comparar. Una postulación necesita un estado y un historial que expliquen qué ocurrió. Eso me ayudó a decidir qué información mostrar en cada vista.</p></article>
            <article><h3>Integrar a través del contrato</h3><p>Trabajar con el backend de mi compañero exigió acordar campos, estados, permisos y respuestas. El contrato de la API permitió conectar lo que presenta la interfaz con las reglas de negocio.</p></article>
            <article><h3>Verificar desde los dos roles</h3><p>Ver el resultado desde la cuenta que toma la decisión y desde la que la recibe permite comprobar el flujo completo, desde el formulario de oferta hasta el historial del estudiante.</p></article>
          </div>
          <p className="source-note">Fuentes de esta entrada: informe, guion y código de FIS Conecta, más el recorrido de demostración repetido para el cuaderno.</p>
        </section>
      </WeekLayout>
    </EvidenceViewer>
  );
}
