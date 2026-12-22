import { contacto } from '../data/contacto';

/** Enlace de WhatsApp con el mensaje inicial ya escrito. */
export function enlaceWhatsapp(mensaje: string = contacto.whatsapp.mensajeInicial) {
  // wa.me acepta solo dígitos: si en los datos quedó un "+", un espacio o un guion, se descarta.
  const numero = contacto.whatsapp.numero.replace(/\D/g, '');
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}

/** Enlace para abrir una dirección en Google Maps. */
export function enlaceMapa(lat: number, lng: number) {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}
