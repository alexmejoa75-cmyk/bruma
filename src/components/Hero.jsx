import { useData, useSettings } from '../lib/data.jsx';
import { useLenis } from '../lib/smooth.jsx';
import { useReviews } from '../lib/reviews.jsx';
import { fmtRating } from '../lib/format.js';
import { goTo } from './Header.jsx';
import Photo from './Photo.jsx';
import Stars from './Stars.jsx';
import Icon from './Icon.jsx';
import CircularText from './reactbits/CircularText.jsx';
import SplitText from './reactbits/SplitText.jsx';
import { google } from '../data/static.js';

const SLOTS = ['Torta o cheesecake', 'Medialunas / brumilunas', 'Cookies'];

export default function Hero() {
  const { gallery } = useData();
  const t = useSettings().texts;
  const lenis = useLenis();
  const { rating, count, mapsUrl } = useReviews();
  const shots = gallery.filter((g) => g.in_hero).slice(0, 3);
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero__in wrap">
        <div className="hero__copy">
          <p className="kicker kicker--light">{t.hero_kicker}</p>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__brand">BRUMA</span>
            <span className="sr-only"> Bakery: panadería y cafetería sin gluten en Ingeniero Maschwitz</span>
          </h1>
          <SplitText tag="p" text={t.hero_title} className="hero__tagline" splitType="words" effect="rise" delay={70} duration={0.9} textAlign="left" trigger="load" />
          <p className="hero__text">{t.hero_text}</p>
          <div className="hero__cta">
            <a href="#menu" className="btn btn--peach" onClick={(e) => (e.preventDefault(), goTo(lenis, 'menu'))}>Ver menú</a>
            <a href="#somos" className="btn btn--ghost-light" onClick={(e) => (e.preventDefault(), goTo(lenis, 'somos'))}>Conocé BRUMA</a>
          </div>
          <a className="gchip" href={mapsUrl} target="_blank" rel="noopener">
            <Icon name="google" size={18} />
            <strong>{fmtRating(rating)}</strong>
            <Stars value={rating} size={14} />
            <span>{count} opiniones en Google</span>
          </a>
        </div>
        <div className="hero__media">
          <div className="hero__grid">
            {[0, 1, 2].map((i) => (
              <Photo key={i} className={`hero__ph hero__ph--${i}`} path={shots[i]?.image_path} alt={shots[i]?.alt} label={SLOTS[i]} eager={i === 0} sizes="(max-width: 900px) 60vw, 30vw" />
            ))}
          </div>
          <div className="hero__badge" aria-hidden="true">
            <CircularText text="SIEMPRE SIN TACC • BEYOND TACC • " spinDuration={28} onHover="slowDown" className="badge-circ" />
          </div>
        </div>
      </div>
      <p className="hero__where wrap">
        <Icon name="pin" size={16} /> Quo Container Center · Local 25, primer piso · Ingeniero Maschwitz <span className="sep">·</span> Google {fmtRating(google.rating)} ★ verificado el {google.checkedAt}
      </p>
    </section>
  );
}
