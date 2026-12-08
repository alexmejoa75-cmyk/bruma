import { instagramPosts, instagramUrl } from '../data/static.js';
import SectionHead from './SectionHead.jsx';
import Icon from './Icon.jsx';
import AnimatedContent from './reactbits/AnimatedContent.jsx';

export default function Instagram() {
  return (
    <section id="instagram" className="section insta" aria-labelledby="insta-title">
      <div className="wrap">
        <SectionHead kicker="@somosbruma" title="Seguinos en Instagram" id="insta-title" light>
          <p>Novedades, procesos y lo que sale del horno cada semana.</p>
        </SectionHead>
        <ul className="insta__grid">
          {instagramPosts.map((p, i) => (
            <AnimatedContent as="li" key={p.url} distance={40} delay={(i % 3) * 0.06}>
              <a className="ipost" href={p.url} target="_blank" rel="noopener" aria-label={`Ver en Instagram: ${p.title} (${p.date})`}>
                <span className="ipost__tag">{p.tag}</span>
                <span className="ipost__title">{p.title}</span>
                <span className="ipost__text">“{p.text}”</span>
                <span className="ipost__date"><Icon name="ig" size={14} /> {p.date}</span>
              </a>
            </AnimatedContent>
          ))}
        </ul>
        <a className="btn btn--peach" href={instagramUrl} target="_blank" rel="noopener">
          <Icon name="ig" size={18} /> Seguir a @somosbruma
        </a>
      </div>
    </section>
  );
}
