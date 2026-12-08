import { useMemo } from 'react';
import { useData, useSettings } from '../lib/data.jsx';
import { fmtPrice, groupCakes, waLink } from '../lib/format.js';
import SectionHead from './SectionHead.jsx';
import Photo from './Photo.jsx';
import Icon from './Icon.jsx';
import AnimatedContent from './reactbits/AnimatedContent.jsx';

export function OrderButton({ product, label = 'Consultar', className = 'btn btn--line btn--sm' }) {
  const b = useSettings().business;
  const wa = waLink(b.whatsapp_e164, `Hola Bruma! Quería consultar por: ${product}`);
  if (wa)
    return (
      <a className={className} href={wa} target="_blank" rel="noopener">
        <Icon name="wa" size={16} /> {label} por WhatsApp
      </a>
    );
  return (
    <a className={className} href={`https://ig.me/m/${b.instagram}`} target="_blank" rel="noopener">
      <Icon name="ig" size={16} /> {label} por Instagram
    </a>
  );
}

export default function Cakes() {
  const { categories, products } = useData();
  const s = useSettings();
  const cakesCat = categories.find((c) => c.slug === 'tortas-por-pedido');
  const groups = useMemo(() => (cakesCat ? groupCakes(products.filter((p) => p.category_id === cakesCat.id)) : []), [products, cakesCat]);
  const featured = products.filter((p) => p.featured && p.category_id !== cakesCat?.id);
  const b = s.business;
  return (
    <section id="tortas" className="section cakes" aria-labelledby="tortas-title">
      <div className="wrap">
        <SectionHead kicker="Por pedido" title="Tortas" id="tortas-title" light>
          <p>{s.texts.tortas_text}</p>
        </SectionHead>
        <ul className="cakes__grid">
          {groups.map((g, i) => (
            <AnimatedContent key={g.key} as="li" distance={50} delay={(i % 3) * 0.06} duration={0.8}>
              <article className={`cake ${g.featured ? 'is-featured' : ''}`}>
                <Photo path={g.image?.path} alt={g.image?.alt || g.title} label={g.title} className="cake__img" ratio={g.image ? "4/5" : "16/9"} sizes="(max-width: 700px) 100vw, 33vw" />
                <div className="cake__body">
                  <h3 className="cake__title">{g.title}</h3>
                  {g.description && <p className="cake__desc">{g.description}</p>}
                  <ul className="cake__sizes">
                    {g.items.map((it) => (
                      <li key={it.id} className={it.available ? '' : 'is-out'}>
                        <span>{it.size ? `${it.size} cm` : it.name}</span>
                        <span>{it.price != null ? fmtPrice(it.price) : 'A convenir'}{!it.available && ' · agotado'}</span>
                      </li>
                    ))}
                  </ul>
                  <OrderButton product={g.title} />
                </div>
              </article>
            </AnimatedContent>
          ))}
        </ul>
        <p className="cakes__how">
          Las tortas se piden con anticipación{b.whatsapp_e164 ? ' por WhatsApp' : ' por mensaje directo de Instagram'} o al {b.phone_display}. El pedido queda confirmado solo cuando Bruma te responde: esta web no toma pedidos ni pagos.
        </p>

        {featured.length > 0 && (
          <div className="feat">
            <h3 className="feat__title">Los que más piden en brumis</h3>
            <ul className="feat__grid">
              {featured.map((p) => (
                <li key={p.id} className="feat__item">
                  <Photo path={p.image_path} alt={p.image_alt || p.name} label={p.name} ratio="1" sizes="(max-width: 700px) 50vw, 20vw" />
                  <h4>{p.name}</h4>
                  {p.description && <p>{p.description}</p>}
                  <span className="feat__price">{p.price != null ? fmtPrice(p.price) : ''}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
