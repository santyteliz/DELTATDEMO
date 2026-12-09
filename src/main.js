import './styles.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, Flip);

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const desktop = window.matchMedia('(min-width: 1024px)');
const saveData = navigator.connection?.saveData === true;

/* ------------------------------------------------------------------
   Smooth scroll
   ------------------------------------------------------------------ */
let lenis = null;
if (!reduce) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

function scrollTo(target) {
  const el = typeof target === 'string' ? $(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -8, duration: 1.4 });
  else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  if (id.length < 2) return;
  const el = $(id);
  if (!el) return;
  e.preventDefault();
  cerrarMenus();
  scrollTo(el);
  history.replaceState(null, '', id);
});

/* ------------------------------------------------------------------
   Header: solid after the hero starts scrolling, hides going down
   ------------------------------------------------------------------ */
const header = $('[data-header]');
let ultimoY = 0;
function onScroll() {
  const y = window.scrollY;
  header.classList.toggle('is-solid', y > 40);
  const abierto = header.classList.contains('menu-abierto') || $('[data-mega]').classList.contains('is-open');
  header.classList.toggle('is-hidden', !abierto && y > 400 && y > ultimoY + 2);
  if (y < ultimoY - 2) header.classList.remove('is-hidden');
  ultimoY = y;
  $('[data-acciones-movil]')?.classList.toggle('is-visible', y > window.innerHeight * 0.7);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ------------------------------------------------------------------
   Mega menu and mobile menu
   ------------------------------------------------------------------ */
const megaBtn = $('[data-mega-btn]');
const mega = $('[data-mega]');
const menuBtn = $('[data-menu-btn]');
const menuMovil = $('[data-menu-movil]');

function setMega(open) {
  mega.classList.toggle('is-open', open);
  megaBtn.setAttribute('aria-expanded', String(open));
  if (open) header.classList.add('is-solid');
  else onScroll();
}
function setMenuMovil(open) {
  menuMovil.classList.toggle('is-open', open);
  header.classList.toggle('menu-abierto', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  open ? lenis?.stop() : lenis?.start();
  document.body.style.overflow = open ? 'hidden' : '';
  if (open && !reduce) {
    gsap.fromTo($$('li', menuMovil), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.035, ease: 'power3.out', delay: 0.15 });
  }
}
function cerrarMenus() {
  if (mega.classList.contains('is-open')) setMega(false);
  if (menuMovil.classList.contains('is-open')) setMenuMovil(false);
}

megaBtn.addEventListener('click', () => setMega(!mega.classList.contains('is-open')));
menuBtn.addEventListener('click', () => setMenuMovil(!menuMovil.classList.contains('is-open')));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !lb.el.classList.contains('is-open')) {
    if (mega.classList.contains('is-open')) { setMega(false); megaBtn.focus(); }
    if (menuMovil.classList.contains('is-open')) { setMenuMovil(false); menuBtn.focus(); }
  }
});
document.addEventListener('click', (e) => {
  if (mega.classList.contains('is-open') && !e.target.closest('[data-mega], [data-mega-btn]')) setMega(false);
});

/* ------------------------------------------------------------------
   Hero: the image opens from the delta of the logo
   ------------------------------------------------------------------ */
const heroMedia = $('[data-hero-media]');
const heroTitulo = $('[data-hero-titulo]');

// Split the headline into words so each one rises from its own mask.
heroTitulo.innerHTML = heroTitulo.textContent.trim().split(/\s+/)
  .map((w) => `<span class="palabra"><span>${w}</span></span>`).join(' ');
const palabras = $$('.palabra > span', heroTitulo);
heroTitulo.style.visibility = 'visible';

function cargarVideoHero() {
  const v = $('[data-hero-video]');
  if (!v || reduce || saveData) return;
  v.src = desktop.matches ? v.dataset.src : v.dataset.src.replace('-1080', '-540');
  v.addEventListener('canplay', () => { v.play().catch(() => {}); gsap.fromTo(v, { opacity: 0 }, { opacity: 1, duration: 1 }); }, { once: true });
  v.load();
}

function intro() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  const pre = $('.preloader');
  const primeraVez = !root.classList.contains('ya-visto');

  if (primeraVez && pre) {
    tl.fromTo('.pre-logo', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 })
      .to('.preloader .barra span', { scaleX: 1, duration: 0.7, ease: 'power2.inOut' }, '-=0.1')
      .to(pre, { opacity: 0, duration: 0.35 })
      .set(pre, { display: 'none' });
    sessionStorage.setItem('dt-visto', '1');
  } else if (pre) {
    pre.style.display = 'none';
  }

  tl.fromTo(heroMedia,
      { clipPath: 'polygon(50% 26%, 50% 26%, 80% 82%, 20% 82%)' },
      { clipPath: 'polygon(50% -60%, 50% -60%, 190% 100%, -90% 100%)', duration: 1.5, ease: 'expo.inOut' })
    .set(heroMedia, { clipPath: 'none' })
    .fromTo(palabras, { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.045 }, '-=0.9')
    .from('[data-hero-resto]', { opacity: 0, y: 24, duration: 0.8, stagger: 0.1 }, '-=0.6')
    .from(header, { yPercent: -100, duration: 0.8, clearProps: 'transform' }, '<')
    .add(cargarVideoHero);
}

if (reduce) {
  $('.preloader')?.remove();
  heroMedia.style.clipPath = 'none';
} else {
  intro();
  // Slow drift of the hero image while it leaves the screen.
  gsap.to(heroMedia, { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
}

/* ------------------------------------------------------------------
   Marquee: constant drift, speeds up with scroll and follows its direction
   ------------------------------------------------------------------ */
function marquee(pista, velocidadBase) {
  if (!pista) return;
  pista.innerHTML += pista.innerHTML; // two copies for a seamless loop
  $$('*', pista).forEach((n, i) => { if (i >= pista.children.length / 2) n.setAttribute?.('aria-hidden', 'true'); });
  let x = 0;
  let direccion = 1;
  let extra = 0;
  if (lenis) lenis.on('scroll', ({ velocity }) => { extra = Math.min(Math.abs(velocity) * 0.6, 14); if (velocity) direccion = Math.sign(velocity); });
  gsap.ticker.add(() => {
    const ancho = pista.scrollWidth / 2;
    x -= (velocidadBase + extra) * direccion;
    extra *= 0.92;
    if (x <= -ancho) x += ancho;
    if (x > 0) x -= ancho;
    pista.style.transform = `translate3d(${x}px,0,0)`;
  });
}
if (!reduce) {
  marquee($('[data-marquee-pista]'), 0.6);
  marquee($('[data-logos-pista]'), 0.45);
}

/* ------------------------------------------------------------------
   Business units: horizontal accordion
   ------------------------------------------------------------------ */
const unidades = $$('[data-unidad]');
function activarUnidad(u) {
  if (!u || u.classList.contains('is-activa')) return;
  unidades.forEach((x) => {
    const activa = x === u;
    x.classList.toggle('is-activa', activa);
    x.setAttribute('aria-expanded', String(activa));
    const v = $('video', x);
    if (!v) return;
    if (activa && desktop.matches && !reduce && !saveData) {
      if (!v.src) { v.src = v.dataset.src; v.addEventListener('canplay', () => gsap.to(v, { opacity: 1, duration: 0.8 }), { once: true }); gsap.set(v, { opacity: 0 }); }
      v.play().catch(() => {});
    } else v.pause();
  });
}
unidades.forEach((u) => {
  u.setAttribute('aria-expanded', String(u.classList.contains('is-activa')));
  let t;
  u.addEventListener('mouseenter', () => { if (desktop.matches) { clearTimeout(t); t = setTimeout(() => activarUnidad(u), 90); } });
  u.addEventListener('mouseleave', () => clearTimeout(t));
  u.addEventListener('focusin', () => activarUnidad(u));
  u.addEventListener('click', () => activarUnidad(u));
  u.addEventListener('keydown', (e) => {
    const i = unidades.indexOf(u);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); unidades[(i + 1) % unidades.length].focus(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); unidades[(i - 1 + unidades.length) % unidades.length].focus(); }
  });
});
// Start the first unit's video when the section comes into view.
ScrollTrigger.create({
  trigger: '[data-unidades]', start: 'top 70%', once: true,
  onEnter: () => { const a = $('.unidad.is-activa'); a.classList.remove('is-activa'); activarUnidad(a); },
});
$$('[data-ir-unidad]').forEach((a) => a.addEventListener('click', () => {
  if (desktop.matches) activarUnidad(unidades[Number(a.dataset.irUnidad)]);
  else setTimeout(() => scrollTo(unidades[Number(a.dataset.irUnidad)]), 50);
}));

/* ------------------------------------------------------------------
   Parallax backgrounds and project reveals
   ------------------------------------------------------------------ */
if (!reduce) {
  $$('[data-parallax]').forEach((el) => {
    gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  ScrollTrigger.batch('.revela', {
    start: 'top 88%',
    once: true,
    onEnter: (els) => els.forEach((el, i) => setTimeout(() => el.classList.add('is-visible'), i * 120)),
  });
  $$('.revela').forEach((el) => { el.style.transition = 'clip-path 1.3s cubic-bezier(0.77, 0, 0.175, 1)'; });

  // The big wordmark in the footer rises as the page ends.
  gsap.from('[data-footer-marca]', { yPercent: 40, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });
}

/* ------------------------------------------------------------------
   Project filters (Flip keeps each card's position change visible)
   ------------------------------------------------------------------ */
const filtros = $$('[data-filtro]');
const proyectos = $$('[data-proyectos] > li');
filtros.forEach((b) => b.addEventListener('click', () => {
  const f = b.dataset.filtro;
  filtros.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  const estado = Flip.getState(proyectos);
  proyectos.forEach((p) => {
    const visible = f === 'todos' || p.dataset.tags.split(' ').includes(f);
    p.classList.toggle('is-oculto', !visible);
    // The wide card only stays wide when every project is shown.
    p.classList.toggle('ancho', f === 'todos' && p === proyectos[0]);
  });
  Flip.from(estado, {
    duration: reduce ? 0 : 0.7, ease: 'power3.inOut', absolute: true, nested: true,
    onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.6 }),
    onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.96, duration: 0.4 }),
    onComplete: () => ScrollTrigger.refresh(),
  });
  $$('.revela').forEach((el) => el.classList.add('is-visible'));
}));

/* ------------------------------------------------------------------
   Project lightbox
   ------------------------------------------------------------------ */
const PROYECTOS = {
  'restauracion-bateadora-plasser-theurer': { titulo: 'Restauración de bateadora Plasser & Theurer', meta: 'Ferroviario. Para PH Ingeniería', desc: 'Desarme, arenado, pintura y armado de una bateadora de vía.' },
  'reparacion-barco-arenero': { titulo: 'Reparación y mantenimiento de barco arenero', meta: 'Naval', desc: 'Reparación de casco, soldadura, servicio a motores y sala de máquinas.' },
  'construccion-pasarelas-viaducto-once': { titulo: 'Construcción de pasarelas', meta: 'Ferroviario, construcción. Viaducto de estación Once', desc: 'Pasarelas para protección de proyecciones en el viaducto de la estación Once.' },
  'refugio-estacion-marcos-paz': { titulo: 'Refugio en estación de trenes', meta: 'Ferroviario, construcción. Marcos Paz', desc: 'Construcción de un refugio en la estación apeadero de Marcos Paz.' },
  'restauracion-perfiladora-plasser-theurer': { titulo: 'Restauración de perfiladora Plasser & Theurer', meta: 'Ferroviario. Para PH Ingeniería', desc: 'Desarme, arenado, acondicionamiento y pintura.' },
};
let manifiesto = null;
const lb = {
  el: $('[data-lightbox]'), img: $('[data-lb-img]'), fotos: [], i: 0, origen: null,
};
async function abrirLightbox(slug, origen) {
  manifiesto ??= await fetch('/img/proyectos/manifest.json').then((r) => r.json());
  const p = PROYECTOS[slug];
  lb.fotos = manifiesto[slug].filter((f) => !f.name.includes('recorte'));
  lb.i = 0;
  lb.origen = origen;
  $('[data-lb-titulo]').textContent = p.titulo;
  $('[data-lb-meta]').textContent = p.meta;
  $('[data-lb-desc]').textContent = p.desc;
  const thumbs = $('[data-lb-miniaturas]');
  thumbs.innerHTML = lb.fotos.map((f, i) => `<button aria-label="Foto ${i + 1} de ${lb.fotos.length}"><img src="/img/proyectos/${slug}/web/${f.name}-640.webp" alt="" loading="lazy"></button>`).join('');
  $$('button', thumbs).forEach((b, i) => b.addEventListener('click', () => verFoto(i)));
  lb.slug = slug;
  lb.el.hidden = false;
  void lb.el.offsetWidth; // apply the hidden state before the fade starts
  lb.el.classList.add('is-open');
  lenis?.stop();
  document.body.style.overflow = 'hidden';
  verFoto(0, true);
  $('[data-lb-cerrar]').focus();
}
function verFoto(i, primera = false) {
  lb.i = (i + lb.fotos.length) % lb.fotos.length;
  const f = lb.fotos[lb.i];
  const ancho = Math.max(...f.widths);
  const src = `/img/proyectos/${lb.slug}/web/${f.name}-${ancho}.webp`;
  const mostrar = () => {
    lb.img.src = src;
    lb.img.alt = `${PROYECTOS[lb.slug].titulo}, foto ${lb.i + 1} de ${lb.fotos.length}`;
    if (!reduce) gsap.fromTo(lb.img, { opacity: 0, scale: 0.98 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' });
  };
  if (primera || reduce) mostrar();
  else gsap.to(lb.img, { opacity: 0, duration: 0.18, onComplete: mostrar });
  $$('[data-lb-miniaturas] button').forEach((b, j) => b.setAttribute('aria-current', String(j === lb.i)));
  $$('[data-lb-miniaturas] button')[lb.i]?.scrollIntoView({ block: 'nearest', inline: 'center' });
}
function cerrarLightbox() {
  lb.el.classList.remove('is-open');
  setTimeout(() => { lb.el.hidden = true; lb.img.removeAttribute('src'); }, 400);
  lenis?.start();
  document.body.style.overflow = '';
  lb.origen?.focus();
}
$$('[data-proyecto]').forEach((b) => b.addEventListener('click', () => abrirLightbox(b.dataset.proyecto, b)));
$('[data-lb-cerrar]').addEventListener('click', cerrarLightbox);
$('[data-lb-prev]').addEventListener('click', () => verFoto(lb.i - 1));
$('[data-lb-next]').addEventListener('click', () => verFoto(lb.i + 1));
lb.el.addEventListener('click', (e) => { if (e.target.classList.contains('lightbox-escena')) cerrarLightbox(); });
document.addEventListener('keydown', (e) => {
  if (!lb.el.classList.contains('is-open')) return;
  if (e.key === 'Escape') cerrarLightbox();
  if (e.key === 'ArrowRight') verFoto(lb.i + 1);
  if (e.key === 'ArrowLeft') verFoto(lb.i - 1);
  if (e.key === 'Tab') { // keep focus inside the dialog
    const f = $$('button', lb.el);
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
    else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
  }
});
// Swipe on touch screens
let toqueX = null;
lb.el.addEventListener('touchstart', (e) => { toqueX = e.touches[0].clientX; }, { passive: true });
lb.el.addEventListener('touchend', (e) => {
  if (toqueX === null) return;
  const dx = e.changedTouches[0].clientX - toqueX;
  if (Math.abs(dx) > 50) verFoto(lb.i + (dx < 0 ? 1 : -1));
  toqueX = null;
});

/* ------------------------------------------------------------------
   Clients: hide the block when no logos are loaded
   ------------------------------------------------------------------ */
const clientes = $('[data-clientes]');
if (clientes && !$$('.logo-cliente', clientes).length) clientes.hidden = true;

/* ------------------------------------------------------------------
   Contact form (demo: validates and shows what would happen)
   ------------------------------------------------------------------ */
const form = $('[data-form]');
const estado = $('[data-form-estado]');
const selectUnidad = $('[data-form-unidad]');
$$('[data-unidad-form]').forEach((a) => a.addEventListener('click', () => {
  selectUnidad.value = a.dataset.unidadForm;
  setTimeout(() => $('#f-nombre').focus({ preventScroll: true }), 900);
}));
$$('a[href="#express"], a[href*="DeltaT%20Express"]').forEach((a) => a.addEventListener('click', () => { selectUnidad.value = 'DeltaT Express (urgencia)'; }));

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (form.web.value) return; // honeypot
  const faltan = [];
  if (!form.nombre.value.trim()) faltan.push(form.nombre);
  const c = form.contacto.value.trim();
  if (!c || !(/@.+\./.test(c) || c.replace(/\D/g, '').length >= 8)) faltan.push(form.contacto);
  $$('input', form).forEach((i) => i.removeAttribute('aria-invalid'));
  if (faltan.length) {
    faltan.forEach((i) => i.setAttribute('aria-invalid', 'true'));
    estado.textContent = faltan[0] === form.nombre ? 'Completá tu nombre para que sepamos a quién responder.' : 'Dejanos un teléfono o un email válido para responderte.';
    estado.style.color = 'var(--color-delta)';
    faltan[0].focus();
    return;
  }
  estado.style.color = '';
  estado.textContent = `Consulta lista. En la versión final llega al equipo de ${form.unidad.value} y te responden en el día hábil.`;
  form.querySelector('button[type=submit]').textContent = 'Consulta enviada';
  if (!reduce) gsap.fromTo(form, { boxShadow: '0 0 0 0 rgb(238 53 55 / 0.6)' }, { boxShadow: '0 0 0 14px rgb(238 53 55 / 0)', duration: 0.9 });
});

/* ------------------------------------------------------------------
   Magnetic buttons and cursor (mouse only)
   ------------------------------------------------------------------ */
if (finePointer && !reduce) {
  $$('[data-magnetic]').forEach((b) => {
    const xTo = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3.out' });
    const yTo = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3.out' });
    b.addEventListener('mousemove', (e) => {
      const r = b.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.25);
      yTo((e.clientY - r.top - r.height / 2) * 0.35);
    });
    b.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
  });

  const cursor = $('.cursor');
  const cx = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3.out' });
  const cy = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3.out' });
  window.addEventListener('mousemove', (e) => { cx(e.clientX); cy(e.clientY); }, { passive: true });
  document.addEventListener('mouseover', (e) => {
    cursor.classList.toggle('is-hover', !!e.target.closest('a, button, [data-unidad]:not(.is-activa), select, input, textarea'));
  });
} else {
  $('.cursor')?.remove();
}

window.addEventListener('load', () => ScrollTrigger.refresh());
