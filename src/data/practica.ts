/* ------------------------------------------------------------------
   ÁREAS DE PRÁCTICA
   Las áreas y los procedimientos son los habituales de la cirugía general.
   [COMPLETAR] La doctora tiene que confirmar qué procedimientos realiza.
------------------------------------------------------------------- */

export const practica = {
  titular: 'En qué puedo ayudarte.',
  intro: 'La indicación de una cirugía se define siempre en la consulta, después de escucharte y revisarte.',

  areas: [
    {
      nombre: 'Pared abdominal',
      descripcion: 'Hernias inguinales, umbilicales y eventraciones.',
    },
    {
      nombre: 'Vesícula y vía biliar',
      descripcion: 'Cálculos en la vesícula y sus complicaciones.',
    },
    {
      nombre: 'Cirugía laparoscópica',
      descripcion: 'Abordajes mínimamente invasivos cuando el caso lo permite.',
    },
    {
      nombre: 'Cirugía ambulatoria',
      descripcion: 'Procedimientos de baja complejidad, con alta en el día.',
    },
    {
      nombre: 'Urgencias quirúrgicas',
      descripcion: 'Apendicitis y otros cuadros abdominales agudos.',
    },
    {
      nombre: 'Problemas digestivos',
      descripcion: 'Gastritis, reflujo, distensión abdominal y dolor abdominal.',
    },
    {
      nombre: 'Alteración del tránsito intestinal',
      descripcion: 'Diarreas, constipación, sangrados digestivos y hemorroides.',
    },
    {
      nombre: 'Lectura e interpretación de estudios',
      descripcion: 'Endoscopias, tomografías y laboratorios.',
    },
  ],

  // Procedimientos, agrupados.
  procedimientos: [
    {
      grupo: 'Pared abdominal',
      items: [
        'Hernioplastia inguinal',
        'Hernioplastia umbilical',
        'Reparación de eventraciones',
        'Hernia epigástrica',
      ],
    },
    {
      grupo: 'Abdomen',
      items: [
        'Colecistectomía laparoscópica',
        'Apendicectomía laparoscópica',
        'Laparoscopía diagnóstica',
      ],
    },
    {
      grupo: 'Ambulatoria',
      items: [
        'Resección de lipomas y quistes',
        'Quiste pilonidal',
        'Biopsias de piel y partes blandas',
        'Uña encarnada',
      ],
    },
  ],

  notaProcedimientos: 'Listado orientativo.',
};
