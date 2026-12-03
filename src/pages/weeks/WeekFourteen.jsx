import { EvidenceGallery } from '../../components/gallery/EvidenceGallery.jsx';
import { EvidenceViewer } from '../../components/gallery/EvidenceViewer.jsx';
import { WeekLayout } from '../../components/notebook/WeekLayout.jsx';
import { weekFourteenEvidence } from '../../data/week-fourteen-evidence.js';
import { weeks } from '../../data/weeks.js';

const week = weeks[13];
const sections = [
  { id: 'recorrido', label: '01 · El punto de partida' },
  { id: 'productos', label: '02 · Productos en Docker' },
  { id: 'microservicios', label: '03 · Auth + Catálogo' },
  { id: 'kubernetes', label: '04 · El despliegue' },
  { id: 'observabilidad', label: '05 · Salud y observabilidad' },
  { id: 'pruebas', label: '06 · Comprobar el sistema' },
  { id: 'reflexion', label: '07 · Lo que aprendí' },
];

function WeekHero() {
  return (
    <section className="week-hero" aria-labelledby="week-title">
      <div>
        <p className="eyebrow">BITÁCORA DE APRENDIZAJE / SEMANA 14</p>
        <h1 id="week-title">De una API<br /><em>a varios servicios.</em></h1>
        <p className="hero-summary">Productos en contenedores y un ecosistema Auth + Catálogo. Dos prácticas para conectar servicios con JWT, desplegar con Kubernetes y observar qué ocurre cuando una dependencia deja de responder.</p>
        <a className="week-cta" href="#recorrido">Explorar mis trabajos <span aria-hidden="true">↘</span></a>
        <div className="topic-tags"><span>Docker y Compose</span><span>JWT y bases separadas</span><span>Kubernetes y métricas</span></div>
      </div>
      <figure className="project-cover">
        <div className="cover-label"><span>SERVICIOS, CONTENEDORES Y DEPENDENCIAS</span><span>14 / 15</span></div>
        <img src="images/micro-01-compose.webp" alt="Registro del laboratorio con Auth, Catálogo, sus bases de datos y migraciones en Docker Compose" width="1520" height="760" />
        <figcaption className="cover-caption"><span>Una responsabilidad por servicio.<br /><strong>Un recorrido que puedo observar.</strong></span><span aria-hidden="true">{'{14}'}</span></figcaption>
      </figure>
    </section>
  );
}

function EvidenceBlock({ images }) {
  return (
    <>
      <div className="evidence-heading"><h3>El trabajo en imágenes.</h3><p>{images.length} evidencias. Abre una y recorre la galería con las flechas.</p></div>
      <EvidenceGallery images={images} compact />
    </>
  );
}

export function WeekFourteen() {
  return (
    <EvidenceViewer>
      <WeekLayout
        week={week}
        title="De una API a varios servicios"
        hero={<WeekHero />}
        sections={sections}
        indexNote={<>Separar responsabilidades.<br />Conectar los servicios.<br />Observar sus dependencias.</>}
      >
        <section className="lesson" id="recorrido">
          <span className="section-marker">01 / EL PUNTO DE PARTIDA</span>
          <h2>La API ya tiene un contrato.<br /><em>Ahora necesita un entorno.</em></h2>
          <p className="section-lead">En la semana 13 trabajé los recursos y sus respuestas JSON. Esta semana continué con la ejecución y el despliegue: empaquetar una aplicación, conectar su base de datos y repartir responsabilidades entre servicios que se comunican por HTTP.</p>
          <div className="project-directory">
            <a href="#productos"><span>01 / PRÁCTICA INDIVIDUAL</span><h3>Productos en Docker ↗</h3><p>Una API Django, PostgreSQL, salud y dos réplicas con datos compartidos.</p></a>
            <a href="#microservicios"><span>02 / SEGUNDA PRÁCTICA</span><h3>Auth + Catálogo ↗</h3><p>Identidad y productos en servicios separados, conectados mediante JWT.</p></a>
            <a href="#kubernetes"><span>DEL ENTORNO AL DESPLIEGUE</span><h3>Kubernetes y observabilidad ↗</h3><p>Réplicas, disponibilidad, trazas y métricas para entender el conjunto.</p></a>
          </div>
          <ol className="request-flow" aria-label="Recorrido de una consulta autenticada al catálogo">
            <li>Cliente con JWT</li><li>Catálogo valida el token</li><li>Auth confirma el perfil</li><li>Catálogo consulta su base</li><li>Respuesta y trazas</li>
          </ol>
          <p className="source-note">La entrada reúne 12 evidencias originales y cuatro capturas nuevas de los servicios en ejecución el <time dateTime="2026-12-03">3 de diciembre de 2026</time>. Las nuevas pruebas se realizaron en copias Docker independientes de los proyectos originales.</p>
        </section>
        <section className="lesson" id="productos">
          <span className="section-marker">02 / PRÁCTICA 1 · <time dateTime="2026-12-02">2 DE DICIEMBRE</time></span>
          <h2>Empaquetar la aplicación.<br /><em>Conservar sus datos.</em></h2>
          <p className="section-lead">El servicio de productos utiliza Django REST Framework y publica su CRUD en <code>/api/products/</code>. Cada producto tiene nombre, precio, stock y categoría. El serializador rechaza precios negativos y el modelo mantiene el stock como un entero no negativo.</p>
          <a className="repo-link" href="https://github.com/ZairRaaa/Semana_14_practica_1"><span><small>EXPLORAR EL CÓDIGO</small><strong>Semana_14_practica_1</strong></span><span aria-hidden="true">↗</span></a>
          <div className="concept-grid">
            <article><h3>Una imagen por etapas</h3><p>El Dockerfile prepara las dependencias en una etapa de construcción y las copia a la imagen de ejecución. Gunicorn atiende la aplicación con el usuario <code>10001</code>, sin ejecutar el servicio como root.</p></article>
            <article><h3>Una base fuera del contenedor web</h3><p>Compose conecta la aplicación con PostgreSQL 15 mediante una red interna. Un volumen conserva los datos aunque se reemplace el contenedor web; la base no necesita un puerto publicado en el equipo.</p></article>
            <article><h3>Dos réplicas, una colección</h3><p>Las migraciones se ejecutan una vez antes de levantar las réplicas. Las dos instancias web usan la misma base y devuelven los mismos productos. Los puertos publicados se asignan dinámicamente para evitar colisiones al escalar.</p></article>
            <article><h3>Comprobar una dependencia real</h3><p><code>/health/</code> ejecuta <code>SELECT 1</code> en la base. Devuelve 200 cuando responde, 503 durante la caída y vuelve a 200 al recuperarla. Que Gunicorn siga abierto no basta para afirmar que la API está disponible.</p></article>
          </div>
          <EvidenceBlock images={weekFourteenEvidence.productos} />
        </section>
        <section className="lesson" id="microservicios">
          <span className="section-marker">03 / PRÁCTICA 2 · <time dateTime="2026-12-03">3 DE DICIEMBRE</time></span>
          <h2>Auth reconoce al usuario.<br /><em>Catálogo entrega los productos.</em></h2>
          <p className="section-lead">La segunda práctica separa dos proyectos Django. Auth administra usuarios y autenticación; Catálogo guarda sus productos. Cada servicio tiene su propia base PostgreSQL y sus propias migraciones: la consulta entre servicios ocurre por HTTP.</p>
          <a className="repo-link" href="https://github.com/ZairRaaa/Semana_14_practica_2"><span><small>EXPLORAR EL CÓDIGO</small><strong>Semana_14_practica_2</strong></span><span aria-hidden="true">↗</span></a>
          <div className="concept-grid">
            <article><h3>Emitir y validar un JWT</h3><p><code>POST /auth/login/</code> emite un token HS256 con vigencia de 900 segundos. Catálogo comprueba firma, emisor, audiencia, expiración y el permiso <code>catalog:read</code> antes de atender <code>/catalog/products/</code>.</p></article>
            <article><h3>Consultar si el perfil sigue activo</h3><p>Después de validar el JWT, Catálogo llama a <code>/internal/profile/</code> de Auth. La respuesta vincula los productos con el usuario solicitante; desactivar una cuenta puede impedir el acceso aunque su token todavía no haya vencido.</p></article>
            <article><h3>Distinguir las respuestas de acceso</h3><p>Un token ausente, inválido o vencido devuelve 401. Un token sin el permiso requerido devuelve 403. El login limita a cinco intentos por nombre de usuario en 60 segundos; el sexto recibe 429 con <code>Retry-After</code>.</p></article>
            <article><h3>Acotar la espera entre servicios</h3><p>La consulta de perfil tiene tiempos máximos de conexión de 0,5 segundos y lectura de 0,8 segundos, con hasta dos reintentos ante errores transitorios. Ese presupuesto de espera también afecta la latencia que percibe el cliente.</p></article>
          </div>
          <aside className="context-note"><strong>Separar servicios también crea una dependencia</strong><p>Catálogo conserva sus propios datos, pero necesita a Auth para confirmar cada perfil. Si Auth cae, la consulta protegida devuelve 503. El límite de datos está separado; la disponibilidad del recorrido sigue relacionada.</p></aside>
          <EvidenceBlock images={weekFourteenEvidence.microservicios} />
        </section>
        <section className="lesson" id="kubernetes">
          <span className="section-marker">04 / EL DESPLIEGUE</span>
          <h2>Un contenedor ejecuta.<br /><em>El clúster coordina.</em></h2>
          <p className="section-lead">El laboratorio lleva Auth y Catálogo a un clúster local k3d, basado en k3s. El namespace <code>semana14</code> reúne los recursos y Traefik recibe las rutas de autenticación y catálogo mediante Ingress.</p>
          <div className="concept-grid">
            <article><h3>Aplicaciones y puntos de acceso</h3><p>Los Deployments mantienen las réplicas de las aplicaciones. Los Services ClusterIP ofrecen direcciones estables dentro del clúster y el Ingress dirige las peticiones externas al servicio correspondiente.</p></article>
            <article><h3>Datos y configuración</h3><p>PostgreSQL utiliza StatefulSets y volúmenes persistentes. Los Jobs aplican migraciones; ConfigMaps y Secrets aportan configuración. Las NetworkPolicies restringen las conexiones a las bases de datos.</p></article>
            <article><h3>Estar listo antes de recibir tráfico</h3><p>La readiness consulta <code>/health/</code> y la liveness consulta <code>/live/</code>. Una instancia viva puede quedar fuera del tráfico si sus dependencias fallan. La actualización configura <code>maxUnavailable: 0</code> y <code>maxSurge: 1</code>, sujeta a capacidad disponible.</p></article>
            <article><h3>Leer el resultado de un ensayo</h3><p>La prueba original escaló Catálogo de una a tres réplicas: 120 de 120 peticiones respondieron 200, repartidas en 57, 34 y 29 entre los pods. El ensayo duró 26,80 segundos con cuatro clientes concurrentes.</p></article>
          </div>
          <aside className="context-note"><strong>El resultado corresponde a una carga concreta</strong><p>Al preparar esta entrada consulté el clúster existente y confirmé tres réplicas de Catálogo listas. La prueba de 120 peticiones pertenece a la entrega original; no se repitió ese ensayo de carga ni demuestra disponibilidad para cualquier escenario.</p></aside>
          <EvidenceBlock images={weekFourteenEvidence.kubernetes} />
        </section>
        <section className="lesson" id="observabilidad">
          <span className="section-marker">05 / SALUD Y OBSERVABILIDAD</span>
          <h2>Ver la respuesta.<br /><em>Seguir lo que ocurrió detrás.</em></h2>
          <p className="section-lead">Separar la aplicación obliga a relacionar señales de varios procesos. El laboratorio combina comprobaciones de salud, logs estructurados, un identificador compartido y métricas HTTP para explicar el estado del recorrido.</p>
          <div className="concept-grid">
            <article><h3>Vida y disponibilidad</h3><p><code>/live/</code> indica que el proceso responde. La salud de Catálogo comprueba su base y Auth. Al detener Auth en la copia de prueba, liveness siguió en 200, mientras salud y consulta protegida pasaron a 503; se recuperaron al reiniciarlo.</p></article>
            <article><h3>Un identificador de extremo a extremo</h3><p><code>X-Request-ID</code> se propaga de Catálogo a Auth y vuelve al cliente. Los logs JSON registran ruta, estado y duración sin incluir contraseñas ni la cabecera de autorización.</p></article>
            <article><h3>Contar y medir por proceso</h3><p><code>/metrics/</code> expone <code>lab_http_requests_total</code> y <code>lab_http_request_duration_seconds</code> en formato Prometheus. Cada proceso mantiene sus métricas; para una visión del conjunto hay que recolectar y agregar las de todas las réplicas.</p></article>
            <article><h3>Recuperar sin confundir las señales</h3><p>Una base accesible no convierte al catálogo en disponible si Auth no responde. Distinguir esas comprobaciones permite retirar una instancia del tráfico y diagnosticar la dependencia afectada sin confundirla con la caída del proceso.</p></article>
          </div>
          <EvidenceBlock images={weekFourteenEvidence.observabilidad} />
        </section>
        <section className="lesson" id="pruebas">
          <span className="section-marker">06 / COMPROBAR EL SISTEMA</span>
          <h2>Probar el camino esperado.<br /><em>También interrumpirlo.</em></h2>
          <p className="section-lead">La nueva ejecución utilizó datos de demostración y bases independientes. Además de consultar respuestas correctas, comprobé validaciones, permisos y la recuperación de las dependencias.</p>
          <div className="comparison">
            <table>
              <caption>Verificaciones repetidas al preparar esta entrada</caption>
              <thead><tr><th scope="col">Comprobación</th><th scope="col">Alcance</th><th scope="col">Resultado</th></tr></thead>
              <tbody>
                <tr><th scope="row">CRUD de productos</th><td>Crear, consultar, editar y eliminar un producto temporal.</td><td>201, 200, 200 y 204; consulta posterior 404. Un precio negativo devuelve 400.</td></tr>
                <tr><th scope="row">Réplicas y persistencia</th><td>Dos instancias web con PostgreSQL compartido; caída y recuperación de la base.</td><td>Mismos productos en ambas réplicas y salud 200 → 503 → 200.</td></tr>
                <tr><th scope="row">JWT y permisos</th><td>Login válido, token ausente, inválido, vencido y sin el permiso requerido.</td><td>Token válido por 900 segundos y consulta 200; errores de autenticación 401 y de permiso 403.</td></tr>
                <tr><th scope="row">Límite de login</th><td>Seis intentos fallidos consecutivos para un usuario de prueba.</td><td>Cinco respuestas 401; la sexta devuelve 429 con Retry-After.</td></tr>
                <tr><th scope="row">Dependencia de Auth</th><td>Detener Auth, consultar Catálogo y recuperar el servicio.</td><td>Salud y consulta 503, liveness 200; recuperación de salud y consulta con 200.</td></tr>
                <tr><th scope="row">Trazas y métricas</th><td>Seguir una petición entre servicios y consultar /metrics/.</td><td>Request ID compartido en ambos logs y contadores e histogramas disponibles con 200.</td></tr>
              </tbody>
            </table>
          </div>
          <p className="source-note">Las pruebas funcionales se repitieron en Docker Compose con PostgreSQL. La revisión de Kubernetes fue de consulta; las imágenes de despliegue y escalado conservan los resultados de la práctica original.</p>
        </section>
        <section className="lesson" id="reflexion">
          <span className="section-marker">07 / LO QUE APRENDÍ</span>
          <h2>Separar una aplicación<br /><em>cambia cómo la cuido.</em></h2>
          <div className="reflection-grid">
            <article><h3>Elegir límites con un propósito</h3><p>Auth y Catálogo tienen datos y responsabilidades diferentes. Esa separación permite desplegar y escalar sus aplicaciones por separado, pero añade comunicación de red, configuración y más puntos que observar.</p></article>
            <article><h3>Diseñar pensando en la espera y la caída</h3><p>Un timeout, un reintento y una comprobación de salud afectan el comportamiento del conjunto. Probar la caída de Auth me ayudó a entender por qué un proceso vivo puede no estar listo para atender una operación.</p></article>
            <article><h3>Usar la arquitectura que puedo sostener</h3><p>Un monolito sigue siendo útil para un equipo pequeño o transacciones muy relacionadas. Los microservicios tienen sentido cuando sus límites y necesidades de despliegue justifican el costo de operarlos y mantenerlos coordinados.</p></article>
          </div>
          <p className="source-note">Entrada elaborada a partir del código, guías, informes y evidencias de las dos prácticas de la semana 14, la consulta del clúster existente y la nueva ejecución local de los servicios.</p>
        </section>
      </WeekLayout>
    </EvidenceViewer>
  );
}
