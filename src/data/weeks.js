const indexTopics = {
  9: 'Backend con PHP y JSP',
  10: 'Python y API de inventario',
  11: 'Django, plantillas y ORM',
  12: 'Formularios, sesiones y permisos',
  13: 'APIs REST con Django REST Framework',
  14: 'Microservicios, Docker y Kubernetes',
  15: 'FIS Conecta, proyecto final',
};

export const weeks = Array.from({ length: 15 }, (_, index) => {
  const number = index + 1;
  const code = String(number).padStart(2, '0');
  return {
    number,
    code,
    label: 'Semana ' + code,
    path: 'semana-' + code + '/index.html',
    topic: indexTopics[number],
  };
});
