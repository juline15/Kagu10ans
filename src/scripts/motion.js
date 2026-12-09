// Initialisation commune à toutes les pages : GSAP, ScrollTrigger et Lenis.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let lenis;

export function initMotion() {
  if (reduceMotion) return;

  // Défilement fluide, synchronisé avec ScrollTrigger
  lenis = new Lenis({ lerp: 0.1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Les liens d'ancre (#infos…) défilent en douceur
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -40 });
    });
  });

  // Révélation générique : tout élément [data-reveal] apparaît en glissant
  gsap.utils.toArray("[data-reveal]").forEach((el) => {
    if (el.closest("[data-no-auto]")) return;
    gsap.fromTo(
      el,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        delay: parseFloat(el.dataset.delay || 0),
        scrollTrigger: { trigger: el, start: "top 88%" },
      }
    );
  });
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0);
  else window.scrollTo(0, 0);
}

export { gsap, ScrollTrigger };
