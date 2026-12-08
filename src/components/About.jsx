import { useData, useSettings } from '../lib/data.jsx';
import SectionHead from './SectionHead.jsx';
import Photo from './Photo.jsx';
import AnimatedContent from './reactbits/AnimatedContent.jsx';

const SLOTS = ['Fundadores', 'Equipo de trabajo', 'La cocina', 'Primeros momentos', 'El local en Quo'];

export default function About() {
  const { gallery } = useData();
  const t = useSettings().texts;
  const shots = gallery.filter((g) => g.in_about);
  const items = SLOTS.map((label, i) => ({ label, shot: shots[i] }));
  shots.slice(SLOTS.length).forEach((s) => items.push({ label: s.alt, shot: s }));
  return (
    <section id="somos" className="section about" aria-labelledby="somos-title">
      <div className="wrap about__in">
        <div className="about__copy">
          <SectionHead kicker="Somos BRUMA" title={t.about_title} id="somos-title" />
          <AnimatedContent distance={40} duration={0.9}>
            <p className="about__lead">{t.about_lead}</p>
            {t.about_text.split(/\n\s*\n/).map((para, i) => (
              <p key={i} className="about__p">{para}</p>
            ))}
            {t.about_people ? (
              t.about_people.split(/\n\s*\n/).map((para, i) => <p key={`pp${i}`} className="about__p">{para}</p>)
            ) : null}
            <p className="about__sign">Brumis forever sin TACC.</p>
          </AnimatedContent>
        </div>
        <div className="about__media">
          {items.map(({ label, shot }, i) => (
            <figure key={i} className={`about__fig about__fig--${i % 5}`}>
              <Photo path={shot?.image_path} alt={shot?.alt} label={label} sizes="(max-width: 900px) 50vw, 25vw" />
              {shot && <figcaption>{shot.alt}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
