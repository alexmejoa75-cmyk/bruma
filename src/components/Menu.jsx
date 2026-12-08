import { useMemo, useState } from 'react';
import { useData, useSettings } from '../lib/data.jsx';
import { fmtPrice, norm } from '../lib/format.js';
import { fudoUrl } from '../data/static.js';
import SectionHead from './SectionHead.jsx';
import Photo from './Photo.jsx';
import Icon from './Icon.jsx';

export default function Menu() {
  const { categories, products, live } = useData();
  const t = useSettings().texts;
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const [onlyAvail, setOnlyAvail] = useState(false);

  const byCat = useMemo(() => {
    const m = new Map(categories.map((c) => [c.id, []]));
    for (const p of products) m.get(p.category_id)?.push(p);
    return m;
  }, [categories, products]);

  const nq = norm(q.trim());
  const visibleCats = categories.filter((c) => cat === 'all' || c.id === cat);
  const filter = (list) =>
    list.filter((p) => (!nq || norm(`${p.name} ${p.description || ''}`).includes(nq)) && (!onlyAvail || p.available));
  const total = visibleCats.reduce((n, c) => n + filter(byCat.get(c.id) || []).length, 0);

  return (
    <section id="menu" className="section menu" aria-labelledby="menu-title">
      <div className="wrap">
        <SectionHead kicker="La carta de Bruma" title="Menú" id="menu-title">
          <p>
            Cafetería, pastelería, salados, panes y tortas por pedido: todo lo que hoy está en la carta de Bruma, con sus nombres y precios.
            {' '}<a href={fudoUrl} target="_blank" rel="noopener" className="link">Ver la carta oficial en Fudo</a>.
          </p>
        </SectionHead>

        <div className="menu__tools">
          <div className="chips" role="tablist" aria-label="Categorías del menú">
            <button role="tab" aria-selected={cat === 'all'} className={`chip ${cat === 'all' ? 'is-on' : ''}`} onClick={() => setCat('all')}>
              Todo <span className="chip__n">{products.length}</span>
            </button>
            {categories.map((c) => (
              <button key={c.id} role="tab" aria-selected={cat === c.id} className={`chip ${cat === c.id ? 'is-on' : ''}`} onClick={() => setCat(c.id)}>
                {c.name} <span className="chip__n">{byCat.get(c.id)?.length || 0}</span>
              </button>
            ))}
          </div>
          <div className="menu__search">
            <label className="search">
              <Icon name="search" size={18} />
              <span className="sr-only">Buscar en el menú</span>
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar: chipa, key lime, cookie…" />
            </label>
            <label className="toggle">
              <input type="checkbox" checked={onlyAvail} onChange={(e) => setOnlyAvail(e.target.checked)} />
              <span>Solo disponibles</span>
            </label>
          </div>
        </div>

        <p className="menu__count" aria-live="polite">{total} {total === 1 ? 'producto' : 'productos'}</p>

        {visibleCats.map((c) => {
          const list = filter(byCat.get(c.id) || []);
          if (!list.length) return null;
          return (
            <div key={c.id} className="menu__cat">
              <h3 className="menu__cat-title">
                {c.name} <span>{list.length}</span>
              </h3>
              <ul className="menu__grid">
                {list.map((p) => (
                  <li key={p.id} className={`dish ${p.available ? '' : 'is-out'} ${p.image_path ? 'has-img' : ''}`}>
                    {p.image_path && <Photo path={p.image_path} alt={p.image_alt || p.name} className="dish__img" sizes="(max-width: 700px) 40vw, 200px" ratio="1" />}
                    <div className="dish__body">
                      <div className="dish__top">
                        <h4 className="dish__name">{p.name}</h4>
                        <span className="dish__price">{p.price != null ? fmtPrice(p.price) : 'Consultar'}</span>
                      </div>
                      {p.description && <p className="dish__desc">{p.description}</p>}
                      {p.price_note && <p className="dish__note">{p.price_note}</p>}
                      {p.dietary_note && <p className="dish__diet">Info alimentaria (confirmada por Bruma): {p.dietary_note}</p>}
                      <div className="dish__tags">
                        <span className="tag tag--cat">{c.name}</span>
                        {p.by_order && <span className="tag">Por pedido</span>}
                        {p.featured && <span className="tag tag--peach">Destacado</span>}
                        {!p.available && <span className="tag tag--out">Agotado</span>}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
        {total === 0 && <p className="empty">No encontramos productos con esa búsqueda.</p>}

        <div className="menu__foot">
          <p>{t.menu_note}</p>
          <p className="muted">
            Precios de referencia tomados del menú de Fudo; no se actualizan solos. Ante cualquier diferencia vale el menú oficial.
            {live ? '' : ' (Mostrando la versión publicada al compilar el sitio.)'}
          </p>
          <a href={fudoUrl} target="_blank" rel="noopener" className="btn btn--line">Carta oficial en Fudo <Icon name="arrow" size={16} /></a>
        </div>
      </div>
    </section>
  );
}
