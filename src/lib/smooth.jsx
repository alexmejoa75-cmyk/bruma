// Lenis smooth scroll driven by GSAP's ticker so ScrollTrigger stays in sync.
import { createContext, useContext, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const Ctx = createContext({ current: null });

export function SmoothScroll({ enabled = true, children }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!enabled || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    ref.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      ref.current = null;
    };
  }, [enabled]);
  return <Ctx.Provider value={ref}>{children}</Ctx.Provider>;
}

export const useLenis = () => useContext(Ctx);
export function scrollTop(lenisRef) {
  if (lenisRef?.current) lenisRef.current.scrollTo(0, { immediate: true });
  else window.scrollTo(0, 0);
}
