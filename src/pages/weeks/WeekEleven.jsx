import { EvidenceGallery } from '../../components/gallery/EvidenceGallery.jsx';
import { EvidenceViewer } from '../../components/gallery/EvidenceViewer.jsx';
import { WeekLayout } from '../../components/notebook/WeekLayout.jsx';
import { weekElevenEvidence } from '../../data/week-eleven-evidence.js';
import { weeks } from '../../data/weeks.js';

const week = weeks[10];
const sections = [
  { id: 'recorrido', label: '01 · El punto de partida' },
  { id: 'individual', label: '02 · Punto & Papel' },
  { id: 'nexo', label: '03 · NEXO TECH' },
  { id: 'pruebas', label: '04 · Comprobar el recorrido' },
  { id: 'reflexion', label: '05 · Lo que aprendí' },
];

function WeekHero() {
  return (
    <section className="week-hero" aria-labelledby="week-title">
      <div>
        <p className="eyebrow">BITÁCORA DE APRENDIZAJE / SEMANA 11</p>
        <h1 id="week-title">De los datos<br /><em>a la página.</em></h1>
        <p className="hero-summary">Punto & Papel y NEXO TECH: dos catálogos para dar mis primeros pasos con Django. Rutas, vistas, plantillas y modelos conectan una petición del navegador con los productos guardados en SQLite.</p>
        <a className="week-cta" href="#recorrido">Explorar mis trabajos <span aria-hidden="true">↘</span></a>
        <div className="topic-tags"><span>Django y MTV</span><span>Vistas y plantillas</span><span>ORM y SQLite</span></div>
      </div>
      <figure className="project-cover">
        <div className="cover-label"><span>CATÁLOGOS CON DJANGO</span><span>11 / 15</span></div>
        <img src="images/trabajo-2-01.webp" alt="Catálogo de NEXO TECH con búsqueda, categorías y tarjetas de productos tecnológicos" width="982" height="657" />
        <figcaption className="cover-caption"><span>Dos catálogos, un mismo recorrido.<br /><strong>Consultar datos y construir la respuesta.</strong></span><span aria-hidden="true">{'{11}'}</span></figcaption>
      </figure>
    </section>
  );
}

export function WeekEleven() {
  return (
    <EvidenceViewer>
      <WeekLayout
        week={week}
        title="De los datos a la página"
        hero={<WeekHero />}
        sections={sections}
        indexNote={<>Resolver la ruta.<br />Consultar los productos.<br />Renderizar la página.</>}
      >
        <section className="lesson" id="recorrido">
          <span className="section-marker">01 / EL PUNTO DE PARTIDA</span>
          <h2>Una petición entra.<br /><em>Una página toma forma.</em></h2>
          <p className="section-lead">En la semana 10 trabajé con productos en Python y con una API que respondía en JSON. Esta semana utilicé Django para consultar los datos y generar el HTML que recibe el navegador, siguiendo la arquitectura Model-Template-View.</p>
          <div className="project-directory">
            <a href="#individual"><span>01 / PRÁCTICA INDIVIDUAL</span><h3>Punto & Papel ↗</h3><p>Del proyecto inicial a un catálogo de papelería con búsqueda y disponibilidad.</p></a>
            <a href="#nexo"><span>02 / PRÁCTICA GRUPAL</span><h3>NEXO TECH ↗</h3><p>Un catálogo tecnológico con categorías, destacados y datos cargados mediante el ORM.</p></a>
          </div>
          <ol className="request-flow" aria-label="Recorrido de una petición en los catálogos de Django">
            <li>Petición del navegador</li><li>Resolución de URL</li><li>Vista</li><li>Modelo y ORM</li><li>Plantilla</li><li>Respuesta HTML</li>
          </ol>
          <p className="source-note">La vista coordina el recorrido: consulta los productos y entrega el contexto a la plantilla que construye la página.</p>
        </section>
        <section className="lesson" id="individual">
          <span className="section-marker">02 / TRABAJO 1 · <time dateTime="2026-11-11">11 DE NOVIEMBRE</time></span>
          <h2>Punto & Papel:<br /><em>construir paso a paso.</em></h2>
          <p className="section-lead">La práctica individual empezó con un entorno virtual y un proyecto Django. Después conecté las rutas y las vistas, compartí el diseño entre páginas y terminé mostrando seis productos de papelería guardados en SQLite.</p>
          <a className="repo-link" href="https://github.com/ZairRaaa/Semana_11_practica_1"><span><small>EXPLORAR EL CÓDIGO</small><strong>Semana_11_practica_1</strong></span><span aria-hidden="true">↗</span></a>
          <div className="concept-grid">
            <article>
              <h3>Conectar rutas y vistas</h3>
              <p>Separé las rutas de la aplicación y las incorporé a las del proyecto con <code>include()</code>. Una vista basada en función resuelve el inicio y una <code>ListView</code> presenta el catálogo.</p>
            </article>
            <article>
              <h3>Compartir la plantilla base</h3>
              <p>La herencia de plantillas permite mantener el diseño y la navegación en <code>base.html</code>. Los bloques cambian el contenido, mientras las etiquetas y los filtros presentan los productos, el título y la fecha.</p>
            </article>
            <article>
              <h3>Dar persistencia al catálogo</h3>
              <p>Definí el modelo <code>Producto</code>, generé su migración y la apliqué a SQLite. Las consultas del ORM permiten recuperar los registros y filtrar los resultados que recibe la plantilla.</p>
            </article>
            <article>
              <h3>Resolver búsquedas y estados vacíos</h3>
              <p>El catálogo combina la búsqueda por nombre con la disponibilidad. La captura de la búsqueda <code>cuaderno</code> devuelve un producto; la versión inicial sin registros muestra un mensaje para el catálogo vacío.</p>
            </article>
          </div>
          <aside className="context-note"><strong>Comprobar cada paso antes de continuar</strong><p>Las capturas conservan el recorrido: bienvenida de Django, comprobación de la ruta, título y fecha, diseño compartido y catálogo con datos. Así pude distinguir un problema de enrutamiento de uno de contexto o de consulta.</p></aside>
          <div className="evidence-heading"><h3>El trabajo en imágenes.</h3><p>8 capturas. Abre una y recorre la galería con las flechas.</p></div>
          <EvidenceGallery images={weekElevenEvidence.individual} compact />
        </section>
        <section className="lesson" id="nexo">
          <span className="section-marker">03 / TRABAJO 2 · <time dateTime="2026-11-12">12 DE NOVIEMBRE</time></span>
          <h2>NEXO TECH:<br /><em>una colección conectada.</em></h2>
          <p className="section-lead">Junto con Ángel Tocas Anglas desarrollé un catálogo tecnológico con ocho productos. La portada presenta los destacados y el catálogo permite explorar la colección, buscar por nombre y seleccionar una categoría.</p>
          <a className="repo-link" href="https://github.com/taangel687-netizen/SEM11-TOCAS-ROJAS"><span><small>EXPLORAR EL CÓDIGO</small><strong>SEM11-TOCAS-ROJAS</strong></span><span aria-hidden="true">↗</span></a>
          <div className="concept-grid">
            <article>
              <h3>Un modelo para la colección</h3>
              <p><code>Producto</code> reúne nombre, descripción, precio, categoría, stock, imagen y destacado. La portada usa una FBV y el catálogo una <code>ListView</code>, con plantillas que comparten la estructura visual.</p>
            </article>
            <article>
              <h3>Componer las consultas</h3>
              <p>La consulta de portada combina <code>destacado=True</code> y <code>stock__gt=0</code>, ordena por nombre y selecciona tres productos. En el catálogo se combinan categoría y búsqueda parcial con <code>nombre__icontains</code>.</p>
            </article>
          </div>
          <aside className="context-note"><strong>Construir e integrar en equipo</strong><p>Me encargué de la arquitectura, configuración, modelo, migración, carga de datos y ORM. Ángel trabajó las vistas, rutas, plantillas y diseño adaptable. La integración, documentación y validación fueron conjuntas.</p></aside>
          <div className="evidence-heading"><h3>El trabajo en imágenes.</h3><p>4 capturas. Abre una y recorre la galería con las flechas.</p></div>
          <EvidenceGallery images={weekElevenEvidence.nexo} compact />
        </section>
        <section className="lesson" id="pruebas">
          <span className="section-marker">04 / COMPROBAR EL RECORRIDO</span>
          <h2>Que se vea bien.<br /><em>Que los datos respondan.</em></h2>
          <p className="section-lead">Las guías e informes registran comprobaciones de configuración, migraciones, consultas y presentación. Las galerías muestran el resultado visual; los siguientes datos resumen las verificaciones documentadas en cada trabajo.</p>
          <div className="comparison">
            <table>
              <caption>Verificaciones registradas en las entregas de la semana 11</caption>
              <thead><tr><th scope="col">Comprobación</th><th scope="col">Punto & Papel</th><th scope="col">NEXO TECH</th></tr></thead>
              <tbody>
                <tr><th scope="row">Datos y migraciones</th><td>Modelo migrado y seis productos guardados mediante el ORM.</td><td>Migración inicial y ocho productos cargados con <code>cargar_productos</code>.</td></tr>
                <tr><th scope="row">Búsqueda y filtros</th><td><code>cuaderno</code> y Solo disponibles devuelven un resultado.</td><td>La categoría Audio devuelve dos productos.</td></tr>
                <tr><th scope="row">Pruebas automáticas</th><td>La guía registra ocho pruebas aprobadas.</td><td>El informe registra dos pruebas aprobadas y <code>manage.py check</code> sin observaciones.</td></tr>
                <tr><th scope="row">Vista móvil</th><td>Revisión a 390 px, con desplazamiento horizontal dentro de la tabla.</td><td>Revisión a 390 px sin desbordamiento horizontal.</td></tr>
              </tbody>
            </table>
          </div>
          <p className="source-note">El informe grupal también registra respuestas HTTP 200 en el inicio y el catálogo. La guía individual indica que <code>db.sqlite3</code> se genera localmente y se excluye de los commits.</p>
        </section>
        <section className="lesson" id="reflexion">
          <span className="section-marker">05 / LO QUE APRENDÍ</span>
          <h2>Separar responsabilidades<br /><em>me ayuda a seguir el recorrido.</em></h2>
          <div className="reflection-grid">
            <article>
              <h3>Entender qué hace cada pieza</h3>
              <p>La URL decide a qué vista llega la petición. La vista consulta los modelos y prepara el contexto; la plantilla se concentra en presentar la información. Esta separación me ayuda a ubicar dónde revisar cuando falta un dato en pantalla.</p>
            </article>
            <article>
              <h3>Consultar antes de presentar</h3>
              <p>Los filtros del catálogo me permitieron relacionar una decisión de la interfaz con una consulta del ORM. En NEXO TECH pude combinar condiciones para mostrar una categoría o elegir los destacados disponibles.</p>
            </article>
            <article>
              <h3>Conservar el proceso y los estados intermedios</h3>
              <p>La página inicial, el catálogo vacío y los resultados filtrados también cuentan lo que aprendí. Registrar cada etapa permite explicar cómo llegué al resultado y deja una base para seguir con formularios, administración y sesiones.</p>
            </article>
          </div>
          <p className="source-note">Entrada elaborada a partir de la guía individual, el informe grupal y las 12 capturas de ambos trabajos.</p>
        </section>
      </WeekLayout>
    </EvidenceViewer>
  );
}
