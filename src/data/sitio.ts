/* ------------------------------------------------------------------
   DATOS GENERALES DEL SITIO
   Todo lo que diga [COMPLETAR] es un dato de ejemplo que hay que reemplazar.
   Para ver la lista completa de pendientes:  npm run pendientes
------------------------------------------------------------------- */

export const sitio = {
  tratamiento: 'Dra.',
  nombreCompleto: 'Eva Herrera Bravo',

  // El nombre en el hero de la portada: la primera palabra va sola en el primer
  // renglón y las demás ocupan el segundo, de lado a lado.
  nombreEnLineas: ['Eva', 'Herrera', 'Bravo'],

  // Renglón de datos al pie del hero de la portada.
  fichaPortada: [
    { etiqueta: 'Especialidad', valor: 'Cirugía general' },
    { etiqueta: 'Matrícula', valor: 'M.N. 174677 · M.P. 457551' },
  ],

  especialidad: 'Cirujana general',

  // Rótulos que siguen a la especialidad encima del nombre, en la portada.
  // Cada uno va separado por una rayita de acento.
  rotulosPortada: ['F1 Endoscopia', 'Gastroenterología'],
  modalidad: 'Atención en consultorio',

  // Matrículas. Se muestran en el pie y en "Sobre mí".
  matriculas: ['M.N. 174677', 'M.P. 457551'],

  // Descripción corta para buscadores y para compartir en redes.
  descripcion:
    'Dra. Eva Herrera Bravo, cirujana general (M.N. 174677). Atención en consultorio en Garín, Buenos Aires.',

  // Frase de presentación del hero de la portada.
  bajada:
    'Cirugía general con tiempo para escuchar y palabras claras. Atiendo en consultorio en Garín, Buenos Aires.',

  // Texto y destino del botón principal del sitio.
  cta: {
    texto: 'Pedir turno',
    destino: '/#contacto',
  },

  // Aviso legal breve del pie.
  avisoLegal:
    'La información de este sitio es orientativa y no reemplaza una consulta médica.',
};

/* ------------------------------------------------------------------
   SECCIONES Y NAVEGACIÓN
   El sitio es una sola página. Esta lista arma el menú, el pie y la 404, en
   el mismo orden en que se ven las secciones.
   "id" es el ancla de la sección (/#sobre-mi): si se cambia, cambiarla también
   en astro.config.mjs, donde se redirigen las direcciones viejas.
   "numero" es la numeración que se ve en el menú y en el rótulo de cada sección.
------------------------------------------------------------------- */

export const secciones = [
  { id: 'inicio', numero: '00', nombre: 'Inicio' },
  { id: 'sobre-mi', numero: '01', nombre: 'Sobre mí' },
  { id: 'formacion-y-experiencia', numero: '02', nombre: 'Formación y experiencia' },
  { id: 'areas-de-practica', numero: '03', nombre: 'Áreas de práctica' },
  { id: 'donde-atiende', numero: '04', nombre: 'Dónde atiende' },
  { id: 'contacto', numero: '05', nombre: 'Contacto' },
] as const;

export type IdSeccion = (typeof secciones)[number]['id'];

export function seccion(id: IdSeccion) {
  return secciones.find((s) => s.id === id)!;
}

/** Enlace a una sección. Funciona también desde la página 404. */
export const ancla = (id: IdSeccion) => `/#${id}`;
