/* Comportamiento del sitio. */

import { movimiento } from './movimiento';

/** Ejecuta la medición ahora y en cada scroll o cambio de tamaño, una vez por cuadro. */
function alDesplazar(medir: () => void) {
  let pendiente = false;
  const pedir = () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(() => {
      pendiente = false;
      medir();
    });
  };
  window.addEventListener('scroll', pedir, { passive: true });
  window.addEventListener('resize', pedir);
  medir();
}

/* ---------- Cabecera: gana sombra apenas se empieza a bajar ---------- */
function cabecera() {
  const cab = document.querySelector<HTMLElement>('[data-cab]');
  alDesplazar(() => cab?.classList.toggle('con-linea', window.scrollY > 8));
}

/* ---------- Sección actual: marca su enlace y desliza la pestaña del menú ----------
   La actual es la última sección que ya pasó el 40 % de la pantalla; al llegar al
   final de la página, la última. */
function seccionActual() {
  const enlaces = [...document.querySelectorAll<HTMLAnchorElement>('[data-ancla]')];
  const pestanas = document.querySelector<HTMLElement>('[data-pestanas]');
  const secciones = [...new Set(enlaces.map((a) => a.dataset.ancla!))]
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);
  if (!secciones.length) return;

  let actual = '';
  const ubicarPestana = () => {
    const enlace = pestanas?.querySelector<HTMLElement>('[aria-current]');
    if (!pestanas || !enlace) return;
    pestanas.style.setProperty('--px', `${enlace.offsetLeft}px`);
    pestanas.style.setProperty('--pw', `${enlace.offsetWidth}px`);
    pestanas.classList.add('lista');
  };

  const medir = () => {
    const corte = window.innerHeight * 0.4;
    const alFinal = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    const vista = alFinal
      ? secciones[secciones.length - 1]
      : (secciones.filter((s) => s.getBoundingClientRect().top <= corte).pop() ?? secciones[0]);
    if (vista.id === actual) return;
    actual = vista.id;
    enlaces.forEach((a) => {
      if (a.dataset.ancla === actual) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    ubicarPestana();
  };

  alDesplazar(medir);
  window.addEventListener('resize', ubicarPestana);
  document.fonts?.ready.then(ubicarPestana);
}

/* ---------- Menú a pantalla completa ---------- */
function menu() {
  const boton = document.querySelector<HTMLButtonElement>('[data-menu-boton]');
  const panel = document.querySelector<HTMLElement>('[data-menu]');
  if (!boton || !panel) return;

  let abierto = false;
  const fijar = (valor: boolean) => {
    abierto = valor;
    panel.classList.toggle('abierto', abierto);
    panel.toggleAttribute('inert', !abierto);
    boton.setAttribute('aria-expanded', String(abierto));
    boton.textContent = abierto ? 'Cerrar' : 'Menú';
    document.documentElement.classList.toggle('sin-scroll', abierto);
  };

  boton.addEventListener('click', () => fijar(!abierto));
  panel.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) fijar(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !abierto) return;
    fijar(false);
    boton.focus();
  });
  // Mismo corte que el menú de escritorio en global.css.
  window.matchMedia('(min-width: 1180px)').addEventListener('change', (e) => {
    if (e.matches) fijar(false);
  });
}

/* ---------- Texto que entra palabra por palabra ---------- */
function partirEnPalabras() {
  const bloques = document.querySelectorAll<HTMLElement>('[data-palabras]:not([data-partido])');
  bloques.forEach((bloque) => {
    bloque.setAttribute('data-partido', '');
    let n = 0;
    const nodos: Text[] = [];
    const paseo = document.createTreeWalker(bloque, NodeFilter.SHOW_TEXT);
    while (paseo.nextNode()) nodos.push(paseo.currentNode as Text);

    for (const nodo of nodos) {
      const partes = (nodo.textContent ?? '').split(/(\s+)/);
      const fragmento = document.createDocumentFragment();
      for (const parte of partes) {
        if (!parte) continue;
        if (/^\s+$/.test(parte)) {
          fragmento.append(' ');
          continue;
        }
        const caja = document.createElement('span');
        caja.className = 'palabra';
        const interior = document.createElement('span');
        interior.textContent = parte;
        interior.style.setProperty('--p', String(n++));
        caja.append(interior);
        fragmento.append(caja);
      }
      nodo.replaceWith(fragmento);
    }
  });
}

/* ---------- Apariciones al hacer scroll ---------- */
function apariciones() {
  const elementos = document.querySelectorAll<HTMLElement>('[data-aparece], [data-linea], [data-palabras], [data-pulso]');
  if (!('IntersectionObserver' in window)) {
    elementos.forEach((el) => el.classList.add('visible'));
    return;
  }
  const observador = new IntersectionObserver(
    (entradas, obs) => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue;
        entrada.target.classList.add('visible');
        obs.unobserve(entrada.target);
      }
    },
    { rootMargin: '0px 0px -7% 0px', threshold: 0.01 },
  );
  // Lo que ya está en pantalla al cargar aparece sin esperar al scroll.
  const alto = window.innerHeight;
  elementos.forEach((el) => {
    const caja = el.getBoundingClientRect();
    if (caja.top < alto && caja.bottom > 0) el.classList.add('visible');
    else observador.observe(el);
  });
}

/* ---------- Línea de tiempo: el pulso baja con el scroll y enciende cada hito ----------
   El hito activo es el último cuyo nodo ya cruzó el centro de la pantalla (el primero,
   mientras no se haya empezado a bajar). Los anteriores quedan como recorridos. */
function lineaDeTiempo() {
  const lista = document.querySelector<HTMLElement>('[data-tiempo]');
  const items = [...document.querySelectorAll<HTMLElement>('[data-hito]')];
  if (!lista || !items.length) return;
  const nodos = items.map((el) => el.querySelector<HTMLElement>('[data-nodo]') ?? el);

  alDesplazar(() => {
    const centro = window.innerHeight / 2;
    let ultimo = 0;
    nodos.forEach((nodo, i) => {
      const caja = nodo.getBoundingClientRect();
      const pasado = caja.top + caja.height / 2 <= centro;
      items[i].classList.toggle('recorrido', pasado);
      if (pasado) ultimo = i;
    });
    const enCurso = lista.getBoundingClientRect().bottom > centro;
    items.forEach((el, i) => el.classList.toggle('activo', enCurso && i === ultimo));
    lista.classList.toggle('completa', !enCurso);
  });
}

/* ---------- Formulario de contacto ---------- */
function formulario() {
  const form = document.querySelector<HTMLFormElement>('[data-formulario]');
  if (!form) return;
  const estado = form.querySelector<HTMLElement>('[data-estado]');
  const destino = form.dataset.destino ?? '';
  const correo = form.dataset.correo ?? '';

  const decir = (texto: string) => {
    if (estado) estado.textContent = texto;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const datos = new FormData(form);
    // Campo trampa para robots: si viene completo, no se envía nada.
    if (datos.get('sitio_web')) return;
    datos.delete('sitio_web');

    if (!destino) {
      const asunto = `Consulta desde el sitio — ${datos.get('motivo') ?? ''}`;
      const cuerpo = [
        `Nombre: ${datos.get('nombre') ?? ''}`,
        `Email: ${datos.get('email') ?? ''}`,
        `Teléfono: ${datos.get('telefono') ?? ''}`,
        `Motivo: ${datos.get('motivo') ?? ''}`,
        '',
        String(datos.get('mensaje') ?? ''),
      ].join('\n');
      window.location.href = `mailto:${correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
      decir('Se abrió tu programa de correo con el mensaje listo para enviar.');
      return;
    }

    const boton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    boton?.setAttribute('disabled', '');
    decir('Enviando…');
    try {
      const respuesta = await fetch(destino, {
        method: 'POST',
        body: datos,
        headers: { Accept: 'application/json' },
      });
      if (!respuesta.ok) throw new Error(String(respuesta.status));
      form.reset();
      decir('Mensaje enviado. Te respondemos a la brevedad.');
    } catch {
      decir('No se pudo enviar el mensaje. Probá de nuevo o escribinos por WhatsApp.');
    } finally {
      boton?.removeAttribute('disabled');
    }
  });
}

/* ---------- Apertura: se retira sola al terminar, o antes si la persona interactúa ---------- */
function apertura() {
  const raiz = document.documentElement;
  if (!raiz.classList.contains('intro')) return;
  const gestos = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const;
  let hecho = false;
  const cerrar = (rapido: boolean) => {
    if (hecho) return;
    hecho = true;
    window.clearTimeout(fin);
    gestos.forEach((g) => window.removeEventListener(g, saltar));
    if (!rapido) {
      raiz.classList.remove('intro');
      return;
    }
    raiz.classList.add('intro-salta');
    window.setTimeout(() => raiz.classList.remove('intro', 'intro-salta'), 450);
  };
  const saltar = () => cerrar(true);
  // Termina cuando las hojas acaban de abrirse; el reloj es solo una red de seguridad.
  const fin = window.setTimeout(() => cerrar(false), 6000);
  document.querySelector('.apertura')?.addEventListener('animationend', (e) => {
    if ((e as AnimationEvent).animationName === 'apertura-abre') cerrar(false);
  });
  gestos.forEach((g) => window.addEventListener(g, saltar, { passive: true }));
}

cabecera();
seccionActual();
menu();
partirEnPalabras();
apariciones();
lineaDeTiempo();
formulario();
apertura();
movimiento();
