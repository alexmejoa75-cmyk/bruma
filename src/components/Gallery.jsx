import { useCallback, useEffect, useRef, useState } from 'react';
import { useData } from '../lib/data.jsx';
import { mediaUrl } from '../lib/media.js';
import SectionHead from './SectionHead.jsx';
import Photo from './Photo.jsx';
import Icon from './Icon.jsx';

const KINDS = { tortas: 'Tortas', dulces: 'Productos dulces', salados: 'Salados', cafe: 'Cafetería', local: 'Interior del local', equipo: 'Equipo', procesos: 'Procesos' };
const EMPTY = [
  ['tortas', 'vertical'], ['dulces', 'horizontal'], ['cafe', 'vertical'], ['local', 'horizontal'],
  ['salados', 'cuadrada'], ['equipo', 'vertical'], ['procesos', 'horizontal'], ['local', 'cuadrada']
];

export default function Gallery() {
  const { gallery } = useData();
  const [idx, setIdx] = useState(-1);
  const [kind, setKind] = useState('all');
  const list = gallery.filter((g) => kind === 'all' || g.kind === kind);
  const kinds = [...new Set(gallery.map((g) => g.kind))];
  const close = useCallback(() => setIdx(-1), []);
  const dlg = useRef(null);
  const last = useRef(null);

  useEffect(() => {
    if (idx < 0) return;
    const key = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') setIdx((i) => (i + 1) % list.length);
      if (e.key === 'ArrowLeft') setIdx((i) => (i - 1 + list.length) % list.length);
    };
    window.addEventListener('keydown', key);
    dlg.current?.focus();
    document.documentElement.classList.add('nav-open');
    return () => {
      window.removeEventListener('keydown', key);
      document.documentElement.classList.remove('nav-open');
      last.current?.focus();
    };
  }, [idx, list.length, close]);

  const cur = list[idx];
  return (
    <section id="galeria" className="section gallery" aria-labelledby="galeria-title">
      <div className="wrap">
        <SectionHead kicker="Galería" title="Hecho en Bruma" id="galeria-title">
          {gallery.length === 0 && <p>Este espacio está reservado para las fotos originales de Bruma (tortas, mostrador, cafetería, el local y el equipo). Se suman cuando Bruma autorice sus fotos.</p>}
        </SectionHead>
        {kinds.length > 1 && (
          <div className="chips chips--small" role="group" aria-label="Filtrar galería">
            <button className={`chip ${kind === 'all' ? 'is-on' : ''}`} aria-pressed={kind === 'all'} onClick={() => setKind('all')}>Todas</button>
            {kinds.map((k) => (
              <button key={k} className={`chip ${kind === k ? 'is-on' : ''}`} aria-pressed={kind === k} onClick={() => setKind(k)}>{KINDS[k]}</button>
            ))}
          </div>
        )}
        <ul className="masonry">
          {gallery.length === 0
            ? EMPTY.map(([k, o], i) => (
                <li key={i} className={`masonry__it masonry__it--${o}`}>
                  <Photo label={KINDS[k]} />
                </li>
              ))
            : list.map((g, i) => (
                <li key={g.id} className={`masonry__it masonry__it--${g.orientation}`}>
                  <button className="masonry__btn" onClick={(e) => { last.current = e.currentTarget; setIdx(i); }} aria-label={`Ampliar foto: ${g.alt}`}>
                    <Photo path={g.image_path} alt={g.alt} sizes="(max-width: 700px) 50vw, 33vw" />
                  </button>
                </li>
              ))}
        </ul>
      </div>
      {cur && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={cur.alt} tabIndex={-1} ref={dlg} onClick={(e) => e.target === e.currentTarget && close()}>
          <img src={mediaUrl(cur.image_path)} alt={cur.alt} />
          <p className="lightbox__cap">{cur.alt} <span>{idx + 1} / {list.length}</span></p>
          <button className="lightbox__x" onClick={close} aria-label="Cerrar"><Icon name="close" /></button>
          {list.length > 1 && (
            <>
              <button className="lightbox__nav lightbox__nav--l" onClick={() => setIdx((idx - 1 + list.length) % list.length)} aria-label="Foto anterior"><Icon name="left" /></button>
              <button className="lightbox__nav lightbox__nav--r" onClick={() => setIdx((idx + 1) % list.length)} aria-label="Foto siguiente"><Icon name="right" /></button>
            </>
          )}
        </div>
      )}
    </section>
  );
}
