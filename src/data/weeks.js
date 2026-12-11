const entries = [
  ['Fundamentos de la web', 'DNS, HTTP, estándares y primeros pasos con Visual Studio Code.'],
  ['Diseño y validación de interfaces', 'Requerimientos, prácticas de HTML y CSS y revisión de una galería.'],
  ['Interfaces adaptables', 'Huellitas, el laboratorio interactivo, y las evidencias de Pulso.'],
  ['JavaScript, DOM y Canvas', 'Aula Virtual con sorteos y Órbita con animaciones en Canvas.'],
  ['Primeros pasos con React', 'Plantillas, dependencias y diferencias entre React, Vite y Next.js.'],
  ['Componentes, rutas y datos', 'Órbita, el catálogo Nido y el panel de ventas TecnoAndes.'],
  ['Hooks y estado en React', 'Biblioteca Universitaria, Apex Motors y TaskMaster Pro.'],
  ['Recapitulación del primer tramo', 'Consolidación de notas y repaso de los proyectos de las primeras semanas.'],
  ['Backend con PHP y JSP', 'Patio y Registro de contactos, con formularios y sesiones.'],
  ['Python y API de inventario', 'Gestión de productos y una API con Express y MySQL.'],
  ['Django, plantillas y ORM', 'Punto & Papel y NEXO TECH conectan los modelos con el catálogo.'],
  ['Formularios, sesiones y permisos', 'Fechas en JSP, mesa de ayuda, préstamos, consultas y asistencia.'],
  ['APIs REST con Django REST Framework', 'Tareas, biblioteca y TecnoMarket con filtros, permisos y OpenAPI.'],
  ['Microservicios, Docker y Kubernetes', 'Productos, Auth y Catálogo con JWT, métricas y pruebas de recuperación.'],
  ['FIS Conecta, proyecto final', 'Bolsa de prácticas de la UNCP, postulaciones, convenios y empleabilidad.'],
];

export const weeks = entries.map(([topic, description], index) => {
  const number = index + 1;
  const code = String(number).padStart(2, '0');
  return {
    number,
    code,
    label: 'Semana ' + code,
    path: 'semana-' + code + '/index.html',
    topic,
    description,
  };
});
