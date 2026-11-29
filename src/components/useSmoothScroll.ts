import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// don't re-measure every time the mobile address bar shows/hides — that causes jumps
ScrollTrigger.config({ ignoreMobileResize: true });

export let lenis: Lenis | null = null;

export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // smooth the mouse wheel only; touch keeps the phone's native scrolling
    const l = new Lenis({ lerp: 0.1, anchors: { offset: -20 }, syncTouch: false, touchMultiplier: 1 });
    lenis = l;
    l.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenis = null;
    };
  }, []);
}
