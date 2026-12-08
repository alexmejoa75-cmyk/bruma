import { useEffect, useState } from 'react';
import { useLenis } from '../lib/smooth.jsx';

export const NAV = [
  ['inicio', 'Inicio'],
  ['menu', 'Menú'],
  ['somos', 'Somos BRUMA'],
  ['tortas', 'Tortas'],
  ['galeria', 'Galería'],
  ['resenas', 'Reseñas'],
  ['contacto', 'Contacto']
];

export function goTo(lenisRef, id, close) {
  const el = document.getElementById(id);
  if (!el) return;
  close?.();
  if (lenisRef?.current) lenisRef.current.scrollTo(el, { offset: -72 });
  else el.scrollIntoView({ behavior: 'smooth' });
  history.replaceState(null, '', id === 'inicio' ? location.pathname : `#${id}`);
}

export default function Header() {
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('nav-open', open);
    if (open) lenis.current?.stop();
    else lenis.current?.start();
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open, lenis]);
  const click = (id) => (e) => {
    e.preventDefault();
    goTo(lenis, id, () => setOpen(false));
  };
  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <a className="skip" href="#menu">Saltar al menú</a>
      <div className="header__in wrap">
        <a href="#inicio" className="brand" onClick={click('inicio')} aria-label="BRUMA Bakery Gluten Free, inicio">
          BRUMA<span className="brand__sub">bakery · gluten free</span>
        </a>
        <nav className="nav" aria-label="Principal">
          <ul>
            {NAV.slice(1).map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={click(id)}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <button className="burger" aria-expanded={open} aria-controls="mnav" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen((v) => !v)}>
          <span /><span />
        </button>
      </div>
      <nav id="mnav" className={`mnav ${open ? 'is-open' : ''}`} aria-label="Principal (móvil)" hidden={!open}>
        <ul>
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={click(id)}>{label}</a>
            </li>
          ))}
        </ul>
        <p className="mnav__foot">Lunes a sábado · Quo Container Center, Maschwitz</p>
      </nav>
    </header>
  );
}
