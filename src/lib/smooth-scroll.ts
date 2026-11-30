import Lenis from "lenis";
import "lenis/dist/lenis.css";

let instance: Lenis | null = null;

export function getLenis() {
  return instance;
}

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Starts buttery inertia scrolling for the whole document. Returns a teardown fn. */
export function startSmoothScroll(): () => void {
  if (typeof window === "undefined" || instance) return () => {};
  if (prefersReducedMotion()) return () => {};

  const lenis = new Lenis({
    autoRaf: true,
    lerp: 0.1,
    smoothWheel: true,
    syncTouch: false,
    stopInertiaOnNavigate: true,
  });
  instance = lenis;

  return () => {
    lenis.destroy();
    if (instance === lenis) instance = null;
  };
}

/** Smoothly scrolls to an element, honouring `scroll-padding-top`. */
export function scrollToElement(target: Element) {
  if (instance) instance.scrollTo(target);
  else target.scrollIntoView();
}
