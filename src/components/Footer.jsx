import { useSettings } from '../lib/data.jsx';
import { fudoUrl, instagramUrl } from '../data/static.js';
export default function Footer() {
  const b = useSettings().business;
  return (
    <footer className="footer">
      <div className="wrap footer__in">
        <div>
          <p className="footer__brand">BRUMA</p>
          <p>The original brumi bakers!</p>
        </div>
        <p>
          {b.venue} · {b.street}<br />
          {b.locality}, {b.region}<br />
          <a href={`tel:${b.phone_e164}`}>{b.phone_display}</a>
        </p>
        <p>
          <a href={instagramUrl} target="_blank" rel="noopener">Instagram @{b.instagram}</a><br />
          <a href={fudoUrl} target="_blank" rel="noopener">Carta oficial (Fudo)</a><br />
        </p>
      </div>
      <p className="wrap footer__legal">© {new Date().getFullYear()} {b.name}. Precios y disponibilidad sujetos a cambios.</p>
    </footer>
  );
}
