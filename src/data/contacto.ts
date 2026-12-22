/* ------------------------------------------------------------------
   CONTACTO
   El email es el real. El teléfono y las redes son EJEMPLOS: reemplazarlos.
------------------------------------------------------------------- */

export const contacto = {
  titular: 'Tu próxima consulta, a un mensaje de distancia.',
  intro: 'Para pedir un turno o hacer una consulta, escribime por el medio que prefieras.',

  whatsapp: {
    // Solo números, con código de país y sin "+", espacios ni guiones.
    // Ejemplo para un celular de Buenos Aires: 5491123456789
    numero: '5491100000000', // [COMPLETAR]
    visible: '+54 9 11 0000-0000 [COMPLETAR]',
    // Genérico a propósito: no sumar motivos de consulta, síntomas ni diagnósticos.
    mensajeInicial: 'Hola, quisiera pedir un turno con la Dra. Herrera Bravo.',
  },

  email: 'evahb2@hotmail.com',

  // Redes. Borrá las que no se usen.
  redes: [
    { nombre: 'Instagram', usuario: '@[COMPLETAR]', url: 'https://www.instagram.com/' }, // [COMPLETAR] url
    { nombre: 'LinkedIn', usuario: '[COMPLETAR]', url: 'https://www.linkedin.com/' }, // [COMPLETAR] url
  ],

  // Va debajo del botón de WhatsApp: la información médica se conversa en la consulta.
  avisoPrivacidad: 'No envíes estudios ni información sensible por este medio. Lo vemos en la consulta.',

  horarioRespuesta: 'Respondemos de lunes a viernes, de 9 a 18 h. [COMPLETAR]',

  avisoUrgencias:
    'Estos medios no son para urgencias. Ante una urgencia, andá a la guardia más cercana o llamá al 107.',
};
