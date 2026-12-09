import './styles.css';
import { gsap } from 'gsap';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Replays the hero's opening on a small frame.
const demo = document.querySelector('[data-demo-delta]');
const img = document.querySelector('[data-demo-delta-img]');
function abrir() {
  if (reduce) return;
  gsap.fromTo(img,
    { clipPath: 'polygon(50% 26%, 50% 26%, 80% 82%, 20% 82%)' },
    { clipPath: 'polygon(50% -60%, 50% -60%, 190% 100%, -90% 100%)', duration: 1.5, ease: 'expo.inOut' });
}
demo?.addEventListener('click', abrir);
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { abrir(); o.disconnect(); } }, { threshold: 0.6 }).observe(demo);

document.querySelectorAll('a[href="#"]').forEach((a) => a.addEventListener('click', (e) => e.preventDefault()));
