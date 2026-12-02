import { EvidenceGallery } from '../../components/gallery/EvidenceGallery.jsx';
import { EvidenceViewer } from '../../components/gallery/EvidenceViewer.jsx';
import { WeekLayout } from '../../components/notebook/WeekLayout.jsx';
import { weekThirteenEvidence } from '../../data/week-thirteen-evidence.js';
import { weeks } from '../../data/weeks.js';

const week = weeks[12];
const sections = [
  { id: 'recorrido', label: '01 · El punto de partida' },
  { id: 'tareas', label: '02 · API de tareas' },
  { id: 'biblioteca', label: '03 · Biblioteca Universitaria' },
  { id: 'tecnomarket', label: '04 · TecnoMarket Perú' },
  { id: 'contrato', label: '05 · Contrato y acceso' },
  { id: 'pruebas', label: '06 · Comprobar la API' },
  { id: 'reflexion', label: '07 · Lo que aprendí' },
];

function WeekHero() {
  return (
    <section className="week-hero" aria-labelledby="week-title">
      <div>
        <p className="eyebrow">BITÁCORA DE APRENDIZAJE / SEMANA 13</p>
        <h1 id="week-title">Una API,<br /><em>muchas reglas.</em></h1>
        <p className="hero-summary">Tareas, préstamos de libros y compras simuladas con Django REST Framework. Tres recorridos para convertir modelos en respuestas JSON, validar operaciones y documentar cómo puede utilizarlas un cliente.</p>
        <a className="week-cta" href="#recorrido">Explorar mis trabajos <span aria-hidden="true">↘</span></a>
        <div className="topic-tags"><span>Serialización y ViewSets</span><span>Filtros y paginación</span><span>OpenAPI y acceso</span></div>
      </div>
      <figure className="project-cover">
        <div className="cover-label"><span>RECURSOS, OPERACIONES Y RESPUESTAS</span><span>13 / 15</span></div>
        <img src="images/api-01-swagger.jpg" alt="Swagger muestra la documentación de las APIs REST de la semana 13 y las operaciones del carrito" width="1265" height="712" />
        <figcaption className="cover-caption"><span>Un contrato para cada recurso.<br /><strong>Reglas claras para cada operación.</strong></span><span aria-hidden="true">{'{13}'}</span></figcaption>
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

export function WeekThirteen() {
  return (
    <EvidenceViewer>
      <WeekLayout
        week={week}
        title="Una API, muchas reglas"
        hero={<WeekHero />}
        sections={sections}
        indexNote={<>Representar los datos.<br />Validar la operación.<br />Documentar la respuesta.</>}
      >
        <section className="lesson" id="recorrido">
          <span className="section-marker">01 / EL PUNTO DE PARTIDA</span>
          <h2>El modelo guarda los datos.<br /><em>La API explica cómo usarlos.</em></h2>
          <p className="section-lead">Después de trabajar formularios, sesiones y permisos en la semana 12, continué con APIs RESTful. Django REST Framework me permitió definir recursos, presentar sus datos mediante serializadores y ofrecer operaciones que un cliente puede consultar desde HTTP.</p>
          <div className="project-directory">
            <a href="#tareas"><span>01 / PRÁCTICA INDIVIDUAL</span><h3>API de tareas ↗</h3><p>Serialización, fechas, operaciones CRUD y consultas paginadas.</p></a>
            <a href="#biblioteca"><span>02 / PRÁCTICA 2 · CASO 1</span><h3>Biblioteca Universitaria ↗</h3><p>Catálogo, perfiles, préstamos y devoluciones con control de stock.</p></a>
            <a href="#tecnomarket"><span>03 / PRÁCTICA 2 · CASO 2</span><h3>TecnoMarket Perú ↗</h3><p>Productos, carrito, órdenes y reseñas de compra verificada.</p></a>
          </div>
          <ol className="request-flow" aria-label="Recorrido de una operación en las APIs de la semana">
            <li>Cliente HTTP</li><li>Router y ViewSet</li><li>Permisos y serializador</li><li>Modelos y servicios</li><li>Respuesta JSON</li>
          </ol>
          <p className="source-note">La entrada reúne 14 registros de las entregas originales y cinco capturas nuevas obtenidas al ejecutar las APIs con datos de demostración el <time dateTime="2026-12-01">1 de diciembre de 2026</time>.</p>
        </section>
        <section className="lesson" id="tareas">
          <span className="section-marker">02 / PRÁCTICA 1 · <time dateTime="2026-11-25">25 DE NOVIEMBRE</time></span>
          <h2>Una tarea como recurso.<br /><em>Un enlace para continuar.</em></h2>
          <p className="section-lead">La primera práctica organiza tareas con título, estado y fechas. Un <code>ModelViewSet</code> reúne las operaciones del recurso y <code>DefaultRouter</code> publica la colección y el detalle en <code>/api/tareas/</code>.</p>
          <a className="repo-link" href="https://github.com/ZairRaaa/Semana_13_practica_1"><span><small>EXPLORAR EL CÓDIGO</small><strong>Semana_13_practica_1</strong></span><span aria-hidden="true">↗</span></a>
          <div className="concept-grid">
            <article>
              <h3>Representar y validar</h3>
              <p><code>HyperlinkedModelSerializer</code> incluye el enlace <code>url</code> al detalle. El serializador presenta <code>estado_texto</code>, calcula <code>duracion_dias</code> y rechaza una fecha límite anterior al inicio, incluso cuando una edición parcial solo cambia una fecha.</p>
            </article>
            <article>
              <h3>Filtrar, buscar y ordenar</h3>
              <p>La consulta combina <code>estado</code>, <code>search</code> y <code>ordering</code>. De 14 tareas de demostración, 12 pendientes coinciden con Informe: la primera página contiene diez y la segunda continúa con Informe 2 e Informe 1.</p>
            </article>
          </div>
          <aside className="context-note"><strong>Un enlace al detalle es un primer paso de navegación</strong><p>Seguir <code>url</code> desde la lista permite abrir la representación de una tarea. Esta forma básica de hipermedia conecta la consulta de una colección con el recurso que el cliente quiere revisar.</p></aside>
          <EvidenceBlock images={weekThirteenEvidence.tareas} />
        </section>
        <section className="lesson" id="biblioteca">
          <span className="section-marker">03 / PRÁCTICA 2 · CASO 1 · <time dateTime="2026-11-26">26 DE NOVIEMBRE</time></span>
          <h2>Biblioteca Universitaria:<br /><em>prestar también cambia el inventario.</em></h2>
          <p className="section-lead">El primer caso reúne libros, autores, perfiles y préstamos. La carga de demostración incluye 50 libros, diez lectores y 30 préstamos. El catálogo permite lectura pública; las operaciones de préstamo y el acceso al historial dependen del usuario y sus permisos.</p>
          <a className="repo-link" href="https://github.com/ZairRaaa/Semana_13_practica_2_grupal"><span><small>EXPLORAR EL CÓDIGO DE LOS DOS CASOS</small><strong>Semana_13_practica_2_grupal</strong></span><span aria-hidden="true">↗</span></a>
          <div className="concept-grid">
            <article>
              <h3>Consultar un catálogo relacionado</h3>
              <p>El libro presenta el autor anidado y el campo calculado <code>disponible</code>. Se puede combinar categoría, año, búsqueda y orden; el catálogo pagina de 20 en 20. La nueva consulta por algoritmos muestra cuatro ediciones disponibles desde 2020.</p>
            </article>
            <article>
              <h3>Aplicar las reglas del préstamo</h3>
              <p>El servicio comprueba el stock y el límite de cinco préstamos sin devolver, incluidos los vencidos. Al registrar un préstamo descuenta una unidad; al devolverlo repone el stock y calcula una multa de S/ 2,00 por día de atraso.</p>
            </article>
          </div>
          <aside className="context-note"><strong>Una devolución repetida no debe sumar stock otra vez</strong><p>El servicio comprueba si el préstamo ya tiene fecha de devolución antes de modificar el inventario. La operación se ejecuta dentro de una transacción para mantener relacionados el historial y el stock.</p></aside>
          <EvidenceBlock images={weekThirteenEvidence.biblioteca} />
        </section>
        <section className="lesson" id="tecnomarket">
          <span className="section-marker">04 / PRÁCTICA 2 · CASO 2</span>
          <h2>TecnoMarket Perú:<br /><em>del catálogo a una orden.</em></h2>
          <p className="section-lead">El segundo caso ofrece productos, vendedores, carrito, cupones, órdenes y reseñas. Los datos de demostración incluyen 100 productos, 20 clientes, 50 órdenes y 100 reseñas. El pago y el seguimiento forman parte de una simulación local.</p>
          <div className="concept-grid">
            <article>
              <h3>Encontrar y representar productos</h3>
              <p>El catálogo admite filtros de categoría, marca, precio y disponibilidad, además de búsqueda y orden. La representación incluye categoría anidada, precio con descuento, valoración media y enlaces al vendedor y las reseñas. La paginación es de 24 productos.</p>
            </article>
            <article>
              <h3>Confirmar con las reglas vigentes</h3>
              <p>El checkout vuelve a comprobar stock, aplica los descuentos y el cupón, calcula el IGV configurado del 18 % y guarda el precio unitario de la compra. La creación de la orden, el descuento de inventario y el vaciado del carrito se realizan en una transacción.</p>
            </article>
          </div>
          <ol className="request-flow" aria-label="Estados del flujo simulado de una orden de TecnoMarket">
            <li>Pendiente</li><li>Pagada</li><li>Enviada</li><li>Entregada</li>
          </ol>
          <aside className="context-note"><strong>El historial conserva lo que ocurrió al comprar</strong><p>Los cambios posteriores del catálogo no alteran el precio registrado en la orden. El proyecto exige una compra pagada, enviada o entregada para publicar una reseña del producto.</p></aside>
          <EvidenceBlock images={weekThirteenEvidence.tecnomarket} />
        </section>
        <section className="lesson" id="contrato">
          <span className="section-marker">05 / CONTRATO Y ACCESO</span>
          <h2>La ruta dice dónde.<br /><em>El contrato explica cómo.</em></h2>
          <p className="section-lead">La configuración compartida conecta las rutas con sus serializadores, permisos y documentación. OpenAPI describe las operaciones; Swagger permite explorar sus parámetros y representaciones desde el navegador.</p>
          <div className="concept-grid">
            <article>
              <h3>Separar representación y operación</h3>
              <p>Los serializadores validan y presentan los datos. Los servicios de Biblioteca y TecnoMarket reúnen las reglas de préstamos, devoluciones y compras para que las vistas puedan coordinar la petición.</p>
            </article>
            <article>
              <h3>Autenticar y autorizar</h3>
              <p>Los casos usan tokens con una vigencia predeterminada de 24 horas y permisos por rol o titular del recurso. Un token vencido requiere una nueva autenticación; las escrituras con autenticación de sesión conservan la comprobación CSRF.</p>
            </article>
            <article>
              <h3>Distinguir CORS de CSRF</h3>
              <p>CORS indica qué orígenes puede aceptar el navegador para leer las respuestas. CSRF comprueba las escrituras autenticadas por sesión. El registro de tareas compara un POST rechazado sin el token CSRF con la respuesta 201 al incluirlo.</p>
            </article>
            <article>
              <h3>Comunicar el límite de uso</h3>
              <p>Las políticas de throttling distinguen visitantes, usuarios y operaciones. Cuando se supera un límite, la API responde <code>429</code> y entrega <code>Retry-After</code> para indicar cuánto esperar antes de volver a intentarlo.</p>
            </article>
          </div>
          <EvidenceBlock images={weekThirteenEvidence.contrato} />
        </section>
        <section className="lesson" id="pruebas">
          <span className="section-marker">06 / COMPROBAR LA API</span>
          <h2>Leer la respuesta.<br /><em>Comprobar también el efecto.</em></h2>
          <p className="section-lead">La revisión combinó los registros de las entregas con una nueva ejecución local de los proyectos. Se comprobaron las consultas públicas, el ciclo de una tarea y las pruebas automatizadas de los dos casos.</p>
          <div className="comparison">
            <table>
              <caption>Verificaciones repetidas al preparar esta entrada</caption>
              <thead><tr><th scope="col">Comprobación</th><th scope="col">Alcance</th><th scope="col">Resultado</th></tr></thead>
              <tbody>
                <tr><th scope="row">API de tareas</th><td>Creación, edición parcial, validación de fechas y eliminación.</td><td>201 al crear, 400 ante fechas inválidas, 200 al editar y 204 al eliminar; la consulta posterior devuelve 404.</td></tr>
                <tr><th scope="row">Acceso y consultas</th><td>Escritura anónima y consulta filtrada de tareas.</td><td>403 al escribir sin autenticar; la segunda página conserva las dos tareas restantes de 12 coincidencias.</td></tr>
                <tr><th scope="row">Biblioteca y TecnoMarket</th><td>Suite de pruebas del proyecto de los dos casos.</td><td>15 pruebas aprobadas y diagnóstico de Django sin observaciones.</td></tr>
                <tr><th scope="row">Contrato OpenAPI</th><td>Generación y validación del esquema de los dos casos.</td><td>Validación completada sin advertencias; Swagger disponible en el navegador.</td></tr>
              </tbody>
            </table>
          </div>
          <p className="source-note">La validación se realizó con SQLite y datos de demostración. Los registros de tokens, CORS y respuestas 429 corresponden a las evidencias originales de las prácticas.</p>
        </section>
        <section className="lesson" id="reflexion">
          <span className="section-marker">07 / LO QUE APRENDÍ</span>
          <h2>Una respuesta útil<br /><em>también cuenta lo que pasó.</em></h2>
          <div className="reflection-grid">
            <article>
              <h3>Definir lo que el cliente necesita conocer</h3>
              <p>El enlace al detalle, el estado legible y los campos calculados permiten construir una representación útil del recurso. El serializador me ayuda a decidir qué datos se reciben y cuáles se muestran en la respuesta.</p>
            </article>
            <article>
              <h3>Conservar la consistencia entre operaciones</h3>
              <p>Un préstamo afecta el stock y una compra afecta varios registros. Las transacciones y las comprobaciones al confirmar evitan que una operación incompleta deje el inventario y el historial contando cosas distintas.</p>
            </article>
            <article>
              <h3>Hacer que las reglas se puedan comprobar</h3>
              <p>Los errores de fechas, los permisos y los límites de solicitudes también forman parte del contrato. Documentarlos y probar las respuestas me permite explicar cómo debe continuar un cliente ante cada resultado.</p>
            </article>
          </div>
          <p className="source-note">Entrada elaborada a partir del código, las guías e informe de la semana 13, los registros de prueba y las nuevas capturas de las APIs en ejecución.</p>
        </section>
      </WeekLayout>
    </EvidenceViewer>
  );
}
