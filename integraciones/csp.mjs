/* ------------------------------------------------------------------
   SEGURIDAD: mantiene al día la Content-Security-Policy (CSP) de vercel.json.

   La política solo deja correr scripts que sean archivos del propio sitio. Los que
   van escritos dentro del HTML (los `is:inline` de src/layouts/Base.astro) se
   autorizan por su huella SHA-256: si cambia una letra, cambia la huella.

   Vercel lee vercel.json antes de compilar, así que las huellas tienen que estar
   guardadas en el repositorio. Por eso, al terminar cada `npm run build`:
     - en una computadora, se actualizan solas en vercel.json;
     - en Vercel o en otro servidor de compilación, si no coinciden el build falla.
       Queda en línea la versión anterior, en lugar de publicarse una página rota.
------------------------------------------------------------------- */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const VERCEL = new URL('../vercel.json', import.meta.url);

/** Cabeceras de vercel.json, para que la vista previa local responda con las mismas. */
export function cabeceras() {
  const reglas = JSON.parse(readFileSync(VERCEL, 'utf8')).headers;
  return Object.fromEntries(reglas.flatMap((regla) => regla.headers).map(({ key, value }) => [key, value]));
}

/** Huellas de los scripts escritos en el HTML, y etiquetas que la política bloquearía. */
function revisar(html) {
  const huellas = [];
  const resto = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (_, atributos, codigo) => {
    const esArchivo = /\ssrc\s*=/i.test(atributos);
    // El JSON-LD de los buscadores son datos: el navegador no lo ejecuta.
    const sonDatos = /\stype\s*=\s*["']?application\/(ld\+)?json/i.test(atributos);
    if (!esArchivo && !sonDatos) {
      huellas.push(`'sha256-${createHash('sha256').update(codigo).digest('base64')}'`);
    }
    return '';
  });
  const bloqueadas = resto.match(/<style\b|<[a-z][^>]*\s(?:style|on[a-z]+)\s*=/gi) ?? [];
  return { huellas, bloqueadas };
}

/** @returns {import('astro').AstroIntegration} */
export default function csp() {
  return {
    name: 'csp',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const salida = fileURLToPath(dir);
        const paginas = readdirSync(salida, { recursive: true })
          .filter((archivo) => archivo.endsWith('.html'))
          .map((archivo) => ({ archivo, ...revisar(readFileSync(join(salida, archivo), 'utf8')) }));

        const bloqueadas = paginas.flatMap((p) => p.bloqueadas.map((etiqueta) => `  ${p.archivo}: ${etiqueta}…`));
        if (bloqueadas.length) {
          throw new Error(
            'La política de seguridad (CSP) bloquearía estilos o eventos escritos en el HTML. ' +
              `Pasalos a una hoja de estilos o a un script:\n${bloqueadas.join('\n')}`,
          );
        }

        const politica = cabeceras()['Content-Security-Policy'];
        const [directiva] = politica.match(/script-src [^;]*/);
        const guardadas = directiva.match(/'sha256-[^']*'/g) ?? [];
        const huellas = [...new Set(paginas.flatMap((p) => p.huellas))].sort();
        if (guardadas.sort().join() === huellas.join()) {
          logger.info('Las huellas de vercel.json están al día.');
          return;
        }

        if (process.env.CI || process.env.VERCEL) {
          throw new Error(
            'Cambió un script escrito en el HTML y vercel.json quedó desactualizado: el navegador lo bloquearía. ' +
              'Corré `npm run build` en tu computadora y subí el vercel.json que se actualiza solo.',
          );
        }

        const nueva = [directiva.replace(/ 'sha256-[^']*'/g, ''), ...huellas].join(' ');
        writeFileSync(VERCEL, readFileSync(VERCEL, 'utf8').replace(directiva, nueva));
        logger.warn('Se actualizaron las huellas de vercel.json. Incluí ese archivo en el próximo commit.');
      },
    },
  };
}
