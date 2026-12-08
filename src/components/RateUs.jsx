import { useEffect, useState } from 'react';
import { writeReviewUrl } from '../data/static.js';
import { useSettings } from '../lib/data.jsx';
import { waLink } from '../lib/format.js';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';

const label = (v) => `${String(v).replace('.', ',')} ${v === 1 ? 'estrella' : 'estrellas'}`;
const VALUES = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5];

function StarInput({ value, onChange }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  const key = (e) => {
    const cur = value || 0;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') (e.preventDefault(), onChange(Math.min(5, cur + 0.5)));
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') (e.preventDefault(), onChange(Math.max(0.5, cur - 0.5)));
  };
  return (
    <div className="starin" role="radiogroup" aria-label="Tu calificación de 0,5 a 5 estrellas" onMouseLeave={() => setHover(0)} onKeyDown={key}>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.max(0, Math.min(1, shown - (i - 1)));
        return (
          <span key={i} className="starin__star">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path className="starin__bg" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" />
              <clipPath id={`half${i}`}><rect x="0" y="0" width={24 * fill} height="24" /></clipPath>
              <path className="starin__fg" clipPath={`url(#half${i})`} d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" />
            </svg>
            {[i - 0.5, i].map((v) => (
              <button
                key={v}
                type="button"
                role="radio"
                aria-checked={value === v}
                aria-label={label(v)}
                tabIndex={value ? (value === v ? 0 : -1) : v === 0.5 ? 0 : -1}
                className={`starin__hit ${v % 1 ? 'is-l' : 'is-r'}`}
                onMouseEnter={() => setHover(v)}
                onFocus={() => setHover(0)}
                onClick={() => onChange(v)}
              />
            ))}
          </span>
        );
      })}
      <span className="starin__val" aria-hidden="true">{shown ? String(shown).replace('.', ',') : '–'}</span>
    </div>
  );
}

export default function RateUs() {
  const [rating, setRating] = useState(0);
  const [open, setOpen] = useState(false);
  const [state, setState] = useState('idle'); // idle | error | ready
  const [err, setErr] = useState('');
  const [send, setSend] = useState(null);
  const [copied, setCopied] = useState(false);
  const biz = useSettings().business || {};

  useEffect(() => {
    if (rating && rating <= 3.5) setOpen(true);
  }, [rating]);

  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const message = String(f.get('message') || '').trim();
    const name = String(f.get('name') || '').trim();
    if (!rating) return (setErr('Elegí una calificación con las estrellas.'), setState('error'));
    if (message.length < 3) return (setErr('Contanos en pocas palabras qué podríamos mejorar.'), setState('error'));
    setErr('');
    // Sin base de datos: el comentario se arma listo para enviar por WhatsApp (si hay número cargado) o por email.
    const body = `Calificación: ${label(rating)}

${message}${name ? `

${name}` : ''}`;
    const wa = waLink(biz.whatsapp_e164, body);
    const mail = biz.email ? `mailto:${biz.email}?subject=${encodeURIComponent('Comentario desde la web')}&body=${encodeURIComponent(body)}` : null;
    setSend({ wa, mail, body });
    setState('ready');
  }

  const low = rating && rating <= 3.5;
  return (
    <section id="calificanos" className="section rate" aria-labelledby="rate-title">
      <div className="wrap rate__in">
        <SectionHead kicker="Calificanos" title="¿Cómo fue tu experiencia?" id="rate-title" align="center">
          <p>Tocá las estrellas (podés elegir medias). Tu opinión nos ayuda a mejorar.</p>
        </SectionHead>
        <StarInput value={rating} onChange={(v) => { setRating(v); setState('idle'); }} />
        <div className="rate__msg" aria-live="polite">
          {rating > 0 &&
            (low ? (
              <p>Gracias por tu sinceridad. Si querés, contanos qué podríamos mejorar: el comentario llega solo al equipo de Bruma y no se publica.</p>
            ) : (
              <p>¡Gracias! Nos alegra mucho que lo hayas disfrutado. Si querés dejarnos un comentario privado, también podés.</p>
            ))}
        </div>

        {rating > 3.5 && !open && (
          <button className="btn btn--line" onClick={() => setOpen(true)}>Dejar un comentario privado</button>
        )}

        {open && state !== 'ready' && (
          <form className="rate__form" onSubmit={submit} noValidate onInput={() => setCopied(false)}>
            <label className="field">
              <span>{low ? '¿Qué podríamos mejorar?' : 'Tu comentario'} *</span>
              <textarea name="message" rows="4" maxLength={2000} required />
            </label>
            <div className="field-row">
              <label className="field">
                <span>Nombre (opcional)</span>
                <input name="name" maxLength={100} autoComplete="name" />
              </label>
            </div>
            {state === 'error' && <p className="form-err" role="alert">{err}</p>}
            <button className="btn btn--dark" type="submit">Preparar mensaje</button>
            <p className="fine">Te lo dejamos listo para mandarlo {biz.whatsapp_e164 ? 'por WhatsApp o ' : 'por '}email directo al equipo de Bruma. No se publica en ningún lado.</p>
          </form>
        )}
        {state === 'ready' && send && (
          <div className="rate__ready" role="status">
            <p className="form-ok">¡Gracias! Tu mensaje está listo. Elegí cómo mandarlo:</p>
            <div className="rate__send">
              {send.wa && <a className="btn btn--dark" href={send.wa} target="_blank" rel="noopener"><Icon name="wa" size={18} /> Enviar por WhatsApp</a>}
              {send.mail && <a className="btn btn--dark" href={send.mail}><Icon name="mail" size={18} /> Enviar por email</a>}
              <button className="btn btn--line" type="button" onClick={() => navigator.clipboard?.writeText(send.body).then(() => setCopied(true), () => {})}>
                {copied ? 'Copiado' : 'Copiar texto'}
              </button>
            </div>
            {biz.email && <p className="fine">Si no se abre tu correo, escribinos a <strong>{biz.email}</strong>.</p>}
          </div>
        )}

        <div className="rate__google">
          <p>¿Querés contarlo públicamente? Las reseñas de Google nos ayudan muchísimo.</p>
          <a className="btn btn--google" href={writeReviewUrl} target="_blank" rel="noopener">
            <Icon name="google" size={18} /> Publicar una reseña en Google
          </a>
        </div>
      </div>
    </section>
  );
}
