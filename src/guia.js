import './styles.css';
import { gsap } from 'gsap';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Replays the hero's opening on a small frame.
const demo = document.querySelector('[data-demo-delta]');
const img = document.querySelector('[data-demo-delta-img]');
function abrir() {
  if (reduce) return;
  gsap.fromTo(img, { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 2.2, ease: 'power3.out' });
}
demo?.addEventListener('click', abrir);
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { abrir(); o.disconnect(); } }, { threshold: 0.6 }).observe(demo);

document.querySelectorAll('a[href="#"]').forEach((a) => a.addEventListener('click', (e) => e.preventDefault()));
