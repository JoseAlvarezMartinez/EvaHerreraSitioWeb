import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import csp, { cabeceras } from './integraciones/csp.mjs';

/* Dominio definitivo del sitio, con https:// y sin barra final.
   Ejemplo: 'https://www.draevaherrerabravo.com.ar'
   Mientras esté vacío no se generan URL canónicas, imagen para compartir ni
   sitemap: completarlo es lo primero que hay que hacer al publicar. */
const DOMINIO = '';

export default defineConfig({
  site: DOMINIO || undefined,
  // Solo archivos estáticos: el sitio no tiene servidor, funciones ni API.
  output: 'static',
  integrations: [...(DOMINIO ? [sitemap()] : []), csp()],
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
  // `npm run preview` responde con las cabeceras de seguridad de vercel.json, para
  // probar antes de publicar. En `npm run dev` no van: Astro necesita scripts propios.
  server: ({ command }) => ({ headers: command === 'preview' ? cabeceras() : {} }),
  // Estilos y scripts salen siempre como archivos: la CSP no acepta código suelto en el HTML.
  build: { format: 'directory', inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0, sourcemap: false } },
});
