/* ------------------------------------------------------------------
   FORMACIÓN Y EXPERIENCIA
   Son dos listas para que sea fácil editarlas, pero en la página se ven
   juntas: una sola línea de tiempo, agrupada por el año de "desde".
   Dentro de cada año va primero la formación y después la experiencia,
   en el orden en que están escritas acá.

   Campos de cada etapa:
     desde        año de inicio (o el año del título)
     hasta        (opcional) año de finalización, para períodos cerrados
     enCurso      (opcional) true si sigue hoy
     tipo         (opcional) Grado · Especialidad · Diplomatura · Máster
     titulo       nombre del título, programa o cargo
     institucion  dónde
------------------------------------------------------------------- */

export interface Etapa {
  desde: string;
  hasta?: string;
  enCurso?: boolean;
  tipo?: string;
  titulo: string;
  institucion: string;
}

const formacion: Etapa[] = [
  {
    desde: '2018',
    tipo: 'Grado',
    titulo: 'Médica',
    institucion: 'Universidad Central del Ecuador',
  },
  {
    desde: '2024',
    tipo: 'Especialidad',
    titulo: 'Cirujana General',
    institucion: 'Colegio de Médicos Distrito IV San Martín · Sede UBA',
  },
  {
    desde: '2025',
    tipo: 'Diplomatura',
    titulo: 'Diplomatura en Coloproctología',
    institucion: 'Sociedad Argentina de Coloproctología y Universidad Abierta Interamericana',
  },
  {
    desde: '2026',
    tipo: 'Máster',
    titulo: 'Máster en Proctología',
    institucion: 'TECH Global University · Andorra',
  },
  {
    desde: '2026',
    enCurso: true,
    titulo: 'Endoscopia diagnóstica y terapéutica',
    institucion: 'Universidad de Buenos Aires (UBA)',
  },
  {
    desde: '2026',
    enCurso: true,
    tipo: 'Especialidad',
    titulo: 'Gastroenterología',
    institucion: 'Colegio de Médicos Distrito II',
  },
  {
    desde: '2026',
    enCurso: true,
    tipo: 'Máster',
    titulo: 'Máster en Endoscopia Oncológica',
    institucion: 'TECH Global University · Andorra',
  },
];

const experiencia: Etapa[] = [
  {
    desde: '2019',
    hasta: '2020',
    titulo: 'Directora del Centro de Salud Isinliví',
    institucion: 'Sigchos, Ecuador',
  },
  {
    desde: '2020',
    hasta: '2021',
    titulo: 'Médica',
    institucion: 'Gobierno de la Ciudad Autónoma de Buenos Aires',
  },
  {
    desde: '2020',
    hasta: '2025',
    titulo: 'Tutora de cátedras de cirugía',
    institucion: 'UDH Tigre',
  },
  {
    desde: '2022',
    enCurso: true,
    titulo: 'Médica',
    institucion: 'Sistema de Emergencias de Tigre (SET)',
  },
  {
    desde: '2022',
    hasta: '2023',
    titulo: 'Médica',
    institucion: 'Clínica San Fernando',
  },
  {
    desde: '2024',
    enCurso: true,
    titulo: 'Cirujana de guardia y planta',
    institucion: 'Hospital Zonal de Agudos Magdalena V. de Martínez',
  },
  {
    desde: '2024',
    hasta: '2026',
    titulo: 'Jefa de residentes de Cirugía General',
    institucion: 'Hospital Zonal de Agudos Magdalena V. de Martínez',
  },
  {
    desde: '2025',
    enCurso: true,
    titulo: 'Cirujana de planta',
    institucion: 'Hospital Sanguinetti',
  },
];

export const recorrido = {
  titular: 'Años de formación y de quirófano.',
  intro: 'La formación de una cirujana no termina con la residencia. Este es el recorrido hasta hoy.',
  formacion,
  experiencia,
};
