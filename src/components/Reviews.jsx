import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useReviews } from '../lib/reviews.jsx';
import { fmtRating } from '../lib/format.js';
import { google, writeReviewUrl } from '../data/static.js';
import SectionHead from './SectionHead.jsx';
import Stars from './Stars.jsx';
import Icon from './Icon.jsx';

export default function Reviews() {
  const { rating, count, distribution, reviews, mapsUrl, source } = useReviews();
  const [i, setI] = useState(0);
  const card = useRef(null);
  const n = reviews.length;
  const go = (d) => setI((v) => (v + d + n) % n);
  useEffect(() => {
    if (!card.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(card.current, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' });
  }, [i]);
  const r = reviews[i] || reviews[0];
  const total = distribution?.reduce((a, b) => a + b, 0) || 0;
  return (
    <section id="resenas" className="section reviews" aria-labelledby="resenas-title">
      <div className="wrap reviews__in">
        <div className="reviews__summary">
          <SectionHead kicker="Reseñas de Google" title="Lo que dicen nuestros clientes" id="resenas-title" />
          <div className="score">
            <span className="score__n">{fmtRating(rating)}</span>
            <div>
              <Stars value={rating} size={20} />
              <p>{count} opiniones en Google</p>
            </div>
          </div>
          {distribution && (
            <ul className="dist" aria-label="Distribución de calificaciones en Google">
              {distribution.map((v, k) => (
                <li key={k}>
                  <span>{5 - k}★</span>
                  <span className="dist__bar"><span style={{ width: `${(v / total) * 100}%` }} /></span>
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="reviews__cta">
            <a className="btn btn--peach" href={writeReviewUrl} target="_blank" rel="noopener">Escribir una reseña en Google</a>
            <a className="btn btn--ghost-light" href={mapsUrl} target="_blank" rel="noopener">Ver todas en Google</a>
          </div>
          <p className="fine">
            {source === 'live'
              ? 'Reseñas y calificación obtenidas en vivo desde Google (Google muestra hasta 5 reseñas elegidas por relevancia).'
              : `Calificación, total y distribución verificados en Google Maps el ${google.checkedAt}. Las reseñas son una copia textual de las que Google muestra públicamente ese día; ninguna fue editada ni filtrada.`}
          </p>
        </div>
        {r && (
          <div className="carousel" aria-roledescription="carrusel" aria-label="Reseñas de Google">
            <article ref={card} className="rcard" aria-live="polite">
              <header className="rcard__head">
                <span className="rcard__avatar" aria-hidden="true">{r.author?.[0]}</span>
                <div>
                  <h3 className="rcard__name">{r.author}</h3>
                  <p className="rcard__meta"><Stars value={r.rating} size={14} /> · {r.when}{source !== 'live' ? ` (al ${google.checkedAt})` : ''}</p>
                </div>
                <Icon name="google" size={22} className="rcard__g" title="Reseña publicada en Google" />
              </header>
              <blockquote className="rcard__text">{r.text}</blockquote>
              {r.reply && (
                <div className="rcard__reply">
                  <strong>Respuesta de Bruma</strong>
                  <p>{r.reply}</p>
                </div>
              )}
            </article>
            {n > 1 && (
              <div className="carousel__nav">
                <button onClick={() => go(-1)} aria-label="Reseña anterior"><Icon name="left" /></button>
                <span>{i + 1} / {n}</span>
                <button onClick={() => go(1)} aria-label="Reseña siguiente"><Icon name="right" /></button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
