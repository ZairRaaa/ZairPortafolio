import { EvidenceGallery } from '../../components/gallery/EvidenceGallery.jsx';
import { EvidenceViewer } from '../../components/gallery/EvidenceViewer.jsx';
import { WeekLayout } from '../../components/notebook/WeekLayout.jsx';
import { weekTwelveEvidence } from '../../data/week-twelve-evidence.js';
import { weeks } from '../../data/weeks.js';

const week = weeks[11];
const sections = [
  { id: 'recorrido', label: '01 · El punto de partida' },
  { id: 'jsp', label: '02 · Una fecha en palabras' },
  { id: 'mesa', label: '03 · Mesa de ayuda' },
  { id: 'laboratorio', label: '04 · Préstamos de laboratorio' },
  { id: 'consultas', label: '05 · Consultas médicas' },
  { id: 'asistencia', label: '06 · Asistencia y permisos' },
  { id: 'pruebas', label: '07 · Comprobar las reglas' },
  { id: 'reflexion', label: '08 · Lo que aprendí' },
];

function WeekHero() {
  return (
    <section className="week-hero" aria-labelledby="week-title">
      <div>
        <p className="eyebrow">BITÁCORA DE APRENDIZAJE / SEMANA 12</p>
        <h1 id="week-title">Validar, guardar<br /><em>y dar acceso.</em></h1>
        <p className="hero-summary">Un conversor de fechas en JSP, una mesa de ayuda y tres casos grupales con Django. Esta semana seguí qué ocurre al validar una entrada, guardar una solicitud y decidir a qué puede acceder cada usuario.</p>
        <a className="week-cta" href="#recorrido">Explorar mis trabajos <span aria-hidden="true">↘</span></a>
        <div className="topic-tags"><span>Formularios y validación</span><span>Django Admin</span><span>Sesiones y permisos</span></div>
      </div>
      <figure className="project-cover">
        <div className="cover-label"><span>DEL FORMULARIO AL SEGUIMIENTO</span><span>12 / 15</span></div>
        <img src="images/mesa-03-solicitud-registrada.jpg" alt="Mesa de ayuda confirma una solicitud y entrega su código de seguimiento" width="1264" height="983" />
        <figcaption className="cover-caption"><span>Los datos entran.<br /><strong>Las reglas deciden cómo continuar.</strong></span><span aria-hidden="true">{'{12}'}</span></figcaption>
      </figure>
    </section>
  );
}

function EvidenceBlock({ images }) {
  return (
    <>
      <div className="evidence-heading"><h3>El trabajo en imágenes.</h3><p>{images.length} capturas. Abre una y recorre la galería con las flechas.</p></div>
      <EvidenceGallery images={images} compact />
    </>
  );
}

export function WeekTwelve() {
  return (
    <EvidenceViewer>
      <WeekLayout
        week={week}
        title="Validar, guardar y dar acceso"
        hero={<WeekHero />}
        sections={sections}
        indexNote={<>Validar la entrada.<br />Reconocer al usuario.<br />Aplicar sus permisos.</>}
      >
        <section className="lesson" id="recorrido">
          <span className="section-marker">01 / EL PUNTO DE PARTIDA</span>
          <h2>Mostrar datos fue el inicio.<br /><em>Ahora toca recibirlos.</em></h2>
          <p className="section-lead">En la semana 11 conecté rutas, vistas, plantillas y modelos para mostrar catálogos. Esta vez trabajé con formularios, validadores, administración, middleware y sesiones: las piezas que permiten recibir información y controlar qué puede hacer cada persona.</p>
          <div className="project-directory">
            <a href="#jsp"><span>01 / EJERCICIO CON JSP</span><h3>Una fecha en palabras ↗</h3><p>Recibir una fecha, comprobar que exista y presentarla en español.</p></a>
            <a href="#mesa"><span>02 / PRÁCTICA INDIVIDUAL</span><h3>Mesa de ayuda ↗</h3><p>Registrar una solicitud, validar los campos y consultar su estado con un código.</p></a>
            <a href="#laboratorio"><span>03 / PRÁCTICA GRUPAL · TRES CASOS</span><h3>Usuarios y responsabilidades ↗</h3><p>Préstamos de laboratorio, consultas médicas y asistencia y permisos.</p></a>
          </div>
          <ol className="request-flow" aria-label="Recorrido de una operación protegida en Django">
            <li>Formulario y sesión</li><li>Comprobación de permisos</li><li>Validación de datos</li><li>Operación en la base de datos</li><li>Respuesta y seguimiento</li>
          </ol>
          <p className="source-note">Las 19 capturas de esta entrada se obtuvieron al volver a ejecutar los proyectos con datos de demostración el <time dateTime="2026-11-22">22 de noviembre de 2026</time>.</p>
        </section>
        <section className="lesson" id="jsp">
          <span className="section-marker">02 / EJERCICIO CON JSP Y TOMCAT</span>
          <h2>Una fecha escrita.<br /><em>Una respuesta en palabras.</em></h2>
          <p className="section-lead">El ejercicio consiste en ingresar una fecha con el formato día/mes/año y obtener el día de la semana, el día, el mes y el año en texto. La página JSP procesa el formulario en Tomcat y devuelve el resultado en el mismo documento.</p>
          <div className="concept-grid">
            <article>
              <h3>Interpretar y comprobar la fecha</h3>
              <p><code>LocalDate</code> interpreta la entrada con <code>DateTimeFormatter</code> y el patrón <code>dd/MM/uuuu</code>. <code>ResolverStyle.STRICT</code> permite rechazar fechas inexistentes, como el 31 de febrero.</p>
            </article>
            <article>
              <h3>Presentar el resultado en español</h3>
              <p>El formato de salida utiliza la configuración regional <code>es-PE</code>. La entrada <code>16/11/2026</code> produce <strong>lunes, 16 de noviembre de 2026</strong>; una fecha inválida muestra un mensaje y conserva el valor ingresado.</p>
            </article>
          </div>
          <aside className="context-note"><strong>El formato también se comprueba en el servidor</strong><p>El campo del navegador solicita dos cifras para el día y el mes. El código Java comprueba que la fecha exista y captura <code>DateTimeParseException</code> para mostrar una respuesta comprensible.</p></aside>
          <EvidenceBlock images={weekTwelveEvidence.jsp} />
        </section>
        <section className="lesson" id="mesa">
          <span className="section-marker">03 / PRÁCTICA INDIVIDUAL</span>
          <h2>Mesa de ayuda:<br /><em>una solicitud que se puede seguir.</em></h2>
          <p className="section-lead">La aplicación permite iniciar sesión, registrar un problema y recibir un código de seguimiento. Después, la consulta por código permite conocer el estado de la solicitud, incluso sin una sesión abierta.</p>
          <a className="repo-link" href="https://github.com/ZairRaaa/Semana_12_practica_1"><span><small>EXPLORAR EL CÓDIGO</small><strong>Semana_12_practica_1</strong></span><span aria-hidden="true">↗</span></a>
          <div className="concept-grid">
            <article>
              <h3>Validar antes de guardar</h3>
              <p>El <code>ModelForm</code> normaliza los espacios del nombre y el asunto. Un validador exige al menos una letra en el asunto y la validación general impide que la descripción repita el mismo texto.</p>
            </article>
            <article>
              <h3>Separar registro y seguimiento</h3>
              <p>Registrar requiere autenticación. La consulta utiliza un UUID y devuelve el estado de la solicitud. Las capturas muestran el rechazo de un asunto numérico, el registro corregido y la consulta con estado <strong>Recibida</strong>.</p>
            </article>
          </div>
          <aside className="context-note"><strong>Administrar y observar las solicitudes</strong><p>El código de Django Admin incorpora búsqueda, filtros, días desde el registro y una acción para marcar solicitudes como resueltas. El middleware registra método, vista, estado HTTP y duración, además de añadir la cabecera de política de contenido.</p></aside>
          <EvidenceBlock images={weekTwelveEvidence.mesa} />
        </section>
        <section className="lesson" id="laboratorio">
          <span className="section-marker">04 / PRÁCTICA GRUPAL · CASO 1</span>
          <h2>Préstamos de laboratorio:<br /><em>disponibilidad antes de confirmar.</em></h2>
          <p className="section-lead">El primer caso organiza equipos, laboratorios y préstamos. El catálogo es público; las operaciones cambian según el rol de docente, asistente o administrador.</p>
          <a className="repo-link" href="https://github.com/ZairRaaa/Semana_12_practica_2"><span><small>EXPLORAR EL CÓDIGO</small><strong>Semana_12_practica_2</strong></span><span aria-hidden="true">↗</span></a>
          <div className="concept-grid">
            <article>
              <h3>Comprobar unidades disponibles</h3>
              <p>La prueba con cuatro laptops de simulación muestra el error de disponibilidad: solo hay tres. Al reducir la cantidad a una unidad, el préstamo se guarda y aparece como <strong>Activo</strong> en el historial de la docente.</p>
            </article>
            <article>
              <h3>Dar acceso según la responsabilidad</h3>
              <p>El docente solicita equipos y consulta sus préstamos. El asistente registra préstamos y devoluciones; el administrador gestiona el catálogo y los reportes. La sesión del caso admite 30 minutos de inactividad.</p>
            </article>
          </div>
          <aside className="context-note"><strong>La sesión también aporta contexto</strong><p>Al ingresar como docente, el panel muestra un aviso si existen préstamos vencidos. El historial distingue equipos activos, vencidos y devueltos, para poder seguir cada operación.</p></aside>
          <EvidenceBlock images={weekTwelveEvidence.laboratorio} />
        </section>
        <section className="lesson" id="consultas">
          <span className="section-marker">05 / PRÁCTICA GRUPAL · CASO 2</span>
          <h2>Consultas médicas:<br /><em>cada paciente, su propio recorrido.</em></h2>
          <p className="section-lead">El segundo caso organiza pacientes, médicos y citas. Comparte la base de cuentas y roles del trabajo grupal, con una base de datos propia y una sesión de 20 minutos de inactividad.</p>
          <a className="repo-link" href="https://github.com/taangel687-netizen/CASO-2---AGUILAR---ROJAS-Y-TOCAS-"><span><small>EXPLORAR EL CÓDIGO</small><strong>CASO-2 · ROJAS Y TOCAS</strong></span><span aria-hidden="true">↗</span></a>
          <div className="concept-grid">
            <article>
              <h3>Consultar citas e historial propios</h3>
              <p>La cuenta de paciente permite revisar sus citas y su historial. Las evidencias muestran una cita completada, otra pendiente y un registro clínico con diagnóstico y tratamiento de demostración.</p>
            </article>
            <article>
              <h3>Coordinar la atención por roles</h3>
              <p>Recepción registra pacientes y agenda citas; el médico consulta su agenda y registra atenciones. El código comprueba el rol y la relación con el paciente para autorizar las operaciones sobre su información.</p>
            </article>
          </div>
          <aside className="context-note"><strong>Una agenda tiene reglas de tiempo</strong><p>El proyecto trabaja con citas de 30 minutos y hora de Lima. Sus validaciones contemplan el turno del médico, una segunda cita del paciente el mismo día y los cruces de horarios.</p></aside>
          <EvidenceBlock images={weekTwelveEvidence.consultas} />
        </section>
        <section className="lesson" id="asistencia">
          <span className="section-marker">06 / PRÁCTICA GRUPAL · CASO 3</span>
          <h2>Asistencia y permisos:<br /><em>registrar, solicitar y decidir.</em></h2>
          <p className="section-lead">El tercer caso usa el portal TecnoAndes para registrar entradas y salidas, revisar jornadas y solicitar permisos. Empleados, jefes, RRHH y contabilidad tienen responsabilidades distintas.</p>
          <a className="repo-link" href="https://github.com/taangel687-netizen/CASO-3---AGUILAR---TOCAS---ROJAS"><span><small>EXPLORAR EL CÓDIGO</small><strong>CASO-3 · TOCAS Y ROJAS</strong></span><span aria-hidden="true">↗</span></a>
          <div className="concept-grid">
            <article>
              <h3>Explicar el motivo de un permiso</h3>
              <p>La prueba con el motivo <code>Trámite</code> muestra la exigencia de al menos 30 caracteres. Después de ampliar la explicación, el permiso personal se guarda como <strong>Pendiente</strong>, a la espera de una decisión.</p>
            </article>
            <article>
              <h3>Separar solicitud y aprobación</h3>
              <p>El empleado revisa sus marcaciones y solicitudes. El jefe decide sobre su área, RRHH dispone de reportes globales y correcciones, y contabilidad consulta y exporta reportes. La sesión admite 45 minutos de inactividad.</p>
            </article>
          </div>
          <aside className="context-note"><strong>Conservar la trazabilidad</strong><p>Las correcciones de asistencia requieren una justificación. El sistema registra las decisiones y muestra el estado de los permisos; el saldo de vacaciones se actualiza cuando se aprueba la solicitud correspondiente.</p></aside>
          <EvidenceBlock images={weekTwelveEvidence.asistencia} />
        </section>
        <section className="lesson" id="pruebas">
          <span className="section-marker">07 / COMPROBAR LAS REGLAS</span>
          <h2>Una pantalla explica el resultado.<br /><em>El servidor aplica la regla.</em></h2>
          <p className="section-lead">Las pruebas en navegador permitieron recorrer formularios, errores y confirmaciones. La revisión del código completó el panorama de administración, sesiones, permisos y middleware.</p>
          <div className="comparison">
            <table>
              <caption>Qué se comprobó en cada trabajo</caption>
              <thead><tr><th scope="col">Trabajo</th><th scope="col">Comprobación</th><th scope="col">Resultado observado</th></tr></thead>
              <tbody>
                <tr><th scope="row">JSP</th><td>Fecha válida y fecha inexistente.</td><td>Texto en español o mensaje de error.</td></tr>
                <tr><th scope="row">Mesa de ayuda</th><td>Asunto numérico, registro corregido y consulta por UUID.</td><td>Error de validación, confirmación y estado Recibida.</td></tr>
                <tr><th scope="row">Préstamos</th><td>Solicitar cuatro unidades con tres disponibles y corregir a una.</td><td>Rechazo inicial y préstamo Activo en el historial.</td></tr>
                <tr><th scope="row">Consultas</th><td>Ingresar como paciente de prueba y revisar sus citas e historial.</td><td>Una cita propia completada, otra pendiente y un registro clínico ficticio.</td></tr>
                <tr><th scope="row">Asistencia</th><td>Motivo corto y motivo ampliado para un permiso personal.</td><td>Error inicial y solicitud Pendiente tras la corrección.</td></tr>
              </tbody>
            </table>
          </div>
          <p className="source-note">Las capturas documentan estas operaciones con datos ficticios. La configuración del Admin y las reglas de autorización se describen a partir del código de los proyectos.</p>
        </section>
        <section className="lesson" id="reflexion">
          <span className="section-marker">08 / LO QUE APRENDÍ</span>
          <h2>Recibir información también<br /><em>implica tomar decisiones.</em></h2>
          <div className="reflection-grid">
            <article>
              <h3>Un formato correcto no siempre es un dato válido</h3>
              <p>Una fecha puede tener las barras y cifras esperadas y aun así no existir. Del mismo modo, una cantidad numérica puede superar el stock. Las reglas del servidor completan lo que el formulario puede comprobar.</p>
            </article>
            <article>
              <h3>Identificar al usuario y autorizarlo son pasos distintos</h3>
              <p>La sesión permite reconocer quién ingresa. El rol y la relación con los datos deciden qué puede consultar o modificar: sus préstamos, su historial o las solicitudes de su área.</p>
            </article>
            <article>
              <h3>Una operación necesita seguimiento</h3>
              <p>El UUID de la mesa de ayuda, los estados de un préstamo y la aprobación de un permiso permiten volver a una operación y entender qué pasó después de enviarla.</p>
            </article>
          </div>
          <p className="source-note">Entrada elaborada a partir de los proyectos, sus README, el sílabo de la semana y las 19 capturas de su ejecución.</p>
        </section>
      </WeekLayout>
    </EvidenceViewer>
  );
}
