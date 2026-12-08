import { useEffect, useState } from 'react';
import { useData, useSettings } from '../lib/data.jsx';
import { DAYS, waLink } from '../lib/format.js';
import { directionsUrl, google, instagramUrl } from '../data/static.js';
import SectionHead from './SectionHead.jsx';
import Photo from './Photo.jsx';
import Icon from './Icon.jsx';

function nowInAR() {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Argentina/Buenos_Aires', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t)?.value;
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, hm: `${get('hour')}:${get('minute')}`.replace(/^24/, '00') };
}

export default function Location() {
  const b = useSettings().business;
  const { gallery } = useData();
  const local = gallery.find((g) => g.kind === 'local');
  const [now, setNow] = useState(null);
  useEffect(() => setNow(nowInAR()), []);
  const rows = [1, 2, 3, 4, 5, 6, 0].map((d) => ({ d, h: b.hours.filter((h) => h.day === d) }));
  const today = now && rows.find((r) => r.d === now.day);
  const openNow = today?.h.some((h) => now.hm >= h.open && now.hm < h.close);
  const wa = waLink(b.whatsapp_e164, 'Hola Bruma! ');
  return (
    <section id="contacto" className="section where" aria-labelledby="contacto-title">
      <div className="wrap where__in">
        <div className="where__info">
          <SectionHead kicker="Ubicación y contacto" title="Vení a brumis" id="contacto-title" />
          <address className="where__addr">
            <Icon name="pin" />
            <span>
              <strong>{b.venue}</strong><br />
              {b.street}<br />
              {b.locality}, {b.region} ({b.postal_code})
            </span>
          </address>
          <div className="hours">
            <h3><Icon name="clock" size={18} /> Horarios {now && <span className={`pill ${openNow ? 'pill--on' : ''}`}>{openNow ? 'Abierto ahora' : 'Cerrado ahora'}</span>}</h3>
            <table>
              <tbody>
                {rows.map(({ d, h }) => (
                  <tr key={d} className={now?.day === d ? 'is-today' : ''}>
                    <th scope="row">{DAYS[d]}</th>
                    <td>{h.length ? h.map((x) => `${x.open} a ${x.close}`).join(' y ') : 'Cerrado'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {b.hours_note && <p className="fine">{b.hours_note}</p>}
          </div>
          <ul className="contact">
            <li><a href={`tel:${b.phone_e164}`}><Icon name="phone" size={18} /> {b.phone_display}</a></li>
            {wa && <li><a href={wa} target="_blank" rel="noopener"><Icon name="wa" size={18} /> WhatsApp</a></li>}
            <li><a href={instagramUrl} target="_blank" rel="noopener"><Icon name="ig" size={18} /> @{b.instagram}</a></li>
            {b.email && <li><a href={`mailto:${b.email}`}><Icon name="mail" size={18} /> {b.email}</a></li>}
          </ul>
          <a className="btn btn--dark" href={directionsUrl} target="_blank" rel="noopener">Cómo llegar <Icon name="arrow" size={16} /></a>
        </div>
        <div className="where__media">
          <div className="map">
            {import.meta.env.VITE_PREVIEW ? (
              <a className="map__static" href={google.mapsUrl} target="_blank" rel="noopener">
                <Icon name="pin" size={28} />
                <strong>Quo Container Center</strong>
                <span>Mendoza 1667, Local 25, 1er piso · Ingeniero Maschwitz</span>
                <em>Ver en Google Maps ↗</em>
              </a>
            ) : (
              <iframe title="Mapa: BRUMA Bakery en Quo Container Center, Ingeniero Maschwitz" src={google.embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            )}
          </div>
          <Photo path={local?.image_path} alt={local?.alt} label="El local en Quo Container Center" ratio="16/9" className="where__photo" sizes="(max-width: 900px) 100vw, 45vw" />
        </div>
      </div>
    </section>
  );
}
