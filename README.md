# Dra. Eva Herrera Bravo — sitio web

Landing de una sola página hecha con [Astro](https://astro.build). Genera HTML estático y se publica en Vercel, que aplica las cabeceras de seguridad de `vercel.json`.

## Cómo verlo

```bash
npm install
```

```bash
npm run dev
```

Se abre en `http://localhost:4321`. Los cambios en los archivos se ven al instante.

Para generar la versión final (queda en la carpeta `dist/`):

```bash
npm run build
```

Para revisar que no haya errores de tipos en el código ni en los datos:

```bash
npm run check
```

## Dónde se edita el contenido

Todo el texto vive en `src/data/`. No hace falta tocar el diseño.

| Archivo          | Qué contiene                                                             |
| ---------------- | ------------------------------------------------------------------------ |
| `sitio.ts`       | Nombre, especialidad, matrículas, bajada de la portada y menú            |
| `sobre.ts`       | Presentación, biografía, filosofía de atención, cita, ficha              |
| `recorrido.ts`   | Formación y experiencia: dos listas que se ven en una línea de tiempo    |
| `practica.ts`    | Áreas de práctica y procedimientos                                       |
| `lugares.ts`     | Consultorios (dirección, días, horarios, coberturas, mapa)               |
| `contacto.ts`    | WhatsApp, email, redes, horario de respuesta y avisos                    |

### Datos pendientes

Todo dato de ejemplo está marcado con `[COMPLETAR]`. Para ver la lista completa:

```bash
npm run pendientes
```

Antes de publicar, ese comando tiene que responder «No quedan datos por completar».
Ojo: los procedimientos y las coordenadas del mapa también hay que confirmarlos.
Cada archivo lo aclara arriba.

### Secciones y menú

El orden es Inicio, Sobre mí, Formación y experiencia, Áreas de práctica, Dónde
atiende y Contacto. El menú, el pie y la página 404 salen de la lista `secciones`
de `src/data/sitio.ts`. Para agregar una sección: sumarla a esa lista, crear su
archivo en `src/components/secciones/` y ponerlo en `src/pages/index.astro`.

El sitio era de varias páginas. Las direcciones viejas (`/sobre-mi/`, `/contacto/`,
etc.) llevan solas a su sección: están en `astro.config.mjs`, en `redirects`.

## Fotos

El retrato va en `src/assets/imagenes/`. El nombre de archivo esperado y el tamaño
sugerido están en `src/assets/imagenes/LEEME.md`. Mientras la foto no exista, el
sitio muestra un bloque de color con las iniciales.

## Mapas

Usan OpenStreetMap, sin clave ni cuenta. Solo hay que cargar `lat` y `lng` de
cada lugar en `src/data/lugares.ts`.

## Buscadores (SEO)

- **Dominio:** se define en un solo lugar, `astro.config.mjs` (constante `DOMINIO`).
  Con el dominio cargado, el sitio lleva su URL canónica y su imagen para
  compartir, y se generan `sitemap-index.xml` y la línea `Sitemap:` de `robots.txt`.
  Sin dominio, nada de eso se publica.
- **Descripción:** `src/data/sitio.ts`, campo `descripcion`.
- **Datos estructurados:** la portada publica la ficha de la médica (nombre,
  especialidad, email, consultorio, días y horarios) en el formato que leen los
  buscadores. Sale sola de `src/data/`; los datos que digan `[COMPLETAR]` no se
  publican. La arma `src/lib/seo.ts`.
- **Horarios para buscadores:** en `src/data/lugares.ts`, el campo `atencion` repite
  los días y horarios en formato de máquina. Si cambian `dias` u `horarios`, hay que
  cambiar también `atencion`.
- **Imagen para compartir:** se recorta sola del retrato. Para que salga en buena
  calidad conviene una foto de al menos 1200 px de ancho.

## Cómo está armado el código

| Carpeta            | Qué contiene                                                          |
| ------------------ | --------------------------------------------------------------------- |
| `src/data/`        | Todo el contenido. Es lo único que hace falta tocar para editar textos |
| `src/pages/`       | `index.astro` (la landing) y `404.astro`                               |
| `src/components/secciones/` | Una sección por archivo, con sus estilos propios al final     |
| `src/layouts/`     | `Base.astro`: la estructura común a la landing y la 404                |
| `src/components/`  | Piezas compartidas (cabecera, pie, sección, foto, mapa, SEO)           |
| `src/lib/`         | Utilidades: enlaces, fotos y datos para buscadores                     |
| `src/scripts/`     | `sitio.ts` (comportamiento) y `movimiento.ts` (efectos con el cursor)  |
| `src/styles/`      | `global.css` (sistema de diseño) y `movimiento.css` (animaciones)      |
| `integraciones/`   | `csp.mjs`: mantiene al día la política de seguridad en cada `build`    |

En `global.css` cada selector se define una sola vez, en su sección; el índice
está al principio del archivo.

## Diseño

- Colores, tipografías y espaciados: `src/styles/global.css`, al principio.
  El acento es una sola variable: `--acento`.
- Tipografía: Inter en pesos livianos, servida desde el propio sitio.
- El punto que late en la cabecera es la clase `latido`; se puede reutilizar en
  cualquier otro lugar.
- Las animaciones se desactivan solas si la persona tiene activada la opción
  «reducir movimiento» en su sistema.

### Animaciones

- **Apertura:** la primera vez que alguien entra en la sesión, un latido se traza en el centro,
  la línea se extiende y la pantalla se abre en dos. Dura unos 2,7 segundos y se saltea con un
  clic, una tecla o el scroll. Tiempos y colores: `src/styles/global.css`, bloque «Apertura».
- **Menú:** la pestaña oscura se desliza hasta la sección que se está viendo, y al hacer clic
  la página baja con suavidad.
- **Pulso:** una franja con el trazo de un electrocardiograma cierra la portada
  (`src/components/Pulso.astro`), y otro trazo cruza la tarjeta oscura de Contacto.
- **Línea de tiempo:** en Formación y experiencia, un pulso baja con el scroll y enciende cada año.
- **Con el cursor:** las tarjetas se iluminan donde está el cursor, los botones se le acercan,
  y el retrato de la portada se inclina.
  Todo eso vive en `src/scripts/movimiento.ts` y `src/styles/movimiento.css`, y no corre en
  pantallas táctiles.
- **Al hacer scroll:** los textos grandes entran palabra por palabra, las líneas
  se dibujan, el retrato se descubre con una cortina, y la cabecera
  muestra una barra fina de progreso.
- **Ligadas al scroll** (trazo de la línea de tiempo, barra de progreso): funcionan en Chrome, Edge y Safari recientes. En
  navegadores que no las soportan, esos elementos quedan quietos y se ven bien.
- Para usarlas en contenido nuevo alcanza con un atributo en la etiqueta:
  `data-aparece`, `data-aparece="cortina"`, `data-palabras` o `data-linea`.
  Una clase más: `goteo` (los ítems de una lista entran uno detrás del otro; cada ítem
  lleva `data-j="N"`, de 0 a 12).

## Seguridad

Lo que se configura a mano en GitHub, Vercel y el dominio, y qué hacer ante un incidente,
está en [`SECURITY.md`](SECURITY.md). En el código:

- **Cabeceras:** están en `vercel.json` y las aplica Vercel. Otro hosting no lee ese
  archivo: habría que cargarlas ahí.
- **Política de contenido (CSP):** es la lista de lo que el navegador puede cargar. Permite
  los archivos del propio sitio y el mapa de OpenStreetMap. Para sumar un servicio externo
  hay que agregar su dirección exacta en `vercel.json`; si no, el navegador lo bloquea.
- **Scripts escritos en el HTML** (los de `src/layouts/Base.astro`): cada uno tiene su
  huella en `vercel.json`. Si cambian, `npm run build` la actualiza sola: ese archivo va en
  el mismo commit. Si se olvida, la publicación en Vercel se detiene y avisa.
- **Sin `style="…"` ni `onclick="…"`** en los componentes: la política los bloquea y
  `npm run build` se detiene. El orden de las animaciones va en `data-i`, `data-j`,
  `data-d` o `data-n`.
- **Analytics** recibe la dirección visitada solo con los datos de campaña (`utm_…`).
- **Para probar con las cabeceras puestas:** `npm run build` y después `npm run preview`.
  `npm run dev` no las usa.

## Antes de publicar

1. Completar todos los `[COMPLETAR]`.
2. Cargar las fotos.
3. Cargar el dominio en `astro.config.mjs` (constante `DOMINIO`).
4. `npm run check` y `npm run build`, sin errores.
5. Publicar en Vercel desde la raíz del proyecto. Si se sube solo la carpeta `dist/`, las
   cabeceras de seguridad no se aplican.
