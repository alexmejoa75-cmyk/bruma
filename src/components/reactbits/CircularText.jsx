// CircularText — adaptado de React Bits (https://reactbits.dev/text-animations/circular-text, licencia MIT + Commons Clause)
// Versión con GSAP en lugar de motion/react, para usar una sola librería de animación.
import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export default function CircularText({ text, spinDuration = 30, onHover = 'speedUp', className = '' }) {
  const ref = useRef(null);
  const tween = useRef(null);
  const letters = Array.from(text);

  useGSAP(
    () => {
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
      tween.current = gsap.to(ref.current, { rotation: '+=360', duration: spinDuration, ease: 'none', repeat: -1 });
      return () => tween.current?.kill();
    },
    { scope: ref, dependencies: [spinDuration] }
  );

  const enter = () => {
    if (!tween.current) return;
    if (onHover === 'slowDown') gsap.to(tween.current, { timeScale: 0.4, duration: 0.6 });
    if (onHover === 'speedUp') gsap.to(tween.current, { timeScale: 3, duration: 0.6 });
    if (onHover === 'pause') gsap.to(tween.current, { timeScale: 0, duration: 0.6 });
  };
  const leave = () => tween.current && gsap.to(tween.current, { timeScale: 1, duration: 0.8 });

  return (
    <div ref={ref} className={`circular-text ${className}`} onMouseEnter={enter} onMouseLeave={leave} aria-hidden="true">
      {letters.map((letter, i) => (
        <span key={i} style={{ transform: `rotateZ(${(360 / letters.length) * i}deg)` }}>
          {letter}
        </span>
      ))}
    </div>
  );
}
