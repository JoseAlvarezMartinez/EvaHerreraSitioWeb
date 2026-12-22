import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/* Dominio definitivo del sitio, con https:// y sin barra final.
   Ejemplo: 'https://www.draevaherrerabravo.com.ar'
   Mientras esté vacío no se generan URL canónicas, imagen para compartir ni
   sitemap: completarlo es lo primero que hay que hacer al publicar. */
const DOMINIO = '';

export default defineConfig({
  site: DOMINIO || undefined,
  integrations: DOMINIO ? [sitemap()] : [],
  devToolbar: { enabled: false },
  // El sitio era de varias páginas. Las direcciones viejas llevan a su sección,
  // para que no se rompan los enlaces ya compartidos.
  redirects: {
    '/sobre-mi': '/#sobre-mi',
    '/formacion': '/#formacion-y-experiencia',
    '/experiencia': '/#formacion-y-experiencia',
    '/donde-atiende': '/#donde-atiende',
    '/contacto': '/#contacto',
    '/equipo': '/',
  },
  build: { format: 'directory' },
});
