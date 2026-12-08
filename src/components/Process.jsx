import { useData, useSettings } from '../lib/data.jsx';
import SectionHead from './SectionHead.jsx';
import Photo from './Photo.jsx';
import Icon from './Icon.jsx';
import AnimatedContent from './reactbits/AnimatedContent.jsx';

const STEPS = ['Preparación', 'Elaboración de tortas', 'Decoración', 'Trabajo artesanal', 'Presentación final'];

export default function Process() {
  const { gallery } = useData();
  const t = useSettings().texts;
  const shots = gallery.filter((g) => g.in_process);
  const steps = (t.process_steps?.length ? t.process_steps : STEPS.map((title) => ({ title, text: '' }))).map((s, i) => ({ ...s, shot: shots[i] }));
  return (
    <section id="procesos" className="section process" aria-labelledby="procesos-title">
      <div className="wrap">
        <SectionHead kicker="Procesos" title="Detrás del mostrador" id="procesos-title">
          <p><strong>{t.process_lead}</strong> {t.process_text}</p>
        </SectionHead>
        <ol className="process__track">
          {steps.map((s, i) => (
            <AnimatedContent as="li" key={i} className="process__step" distance={60} delay={i * 0.05}>
              <Photo path={s.shot?.image_path} alt={s.shot?.alt} label={s.title} ratio="3/4" sizes="(max-width: 700px) 80vw, 22vw" />
              <span className="process__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              {(s.text || s.shot?.alt) && <p>{s.text || s.shot.alt}</p>}
            </AnimatedContent>
          ))}
        </ol>
        <a className="link link--arrow" href="https://www.instagram.com/somosbruma/p/DdjrwHxIHCK/" target="_blank" rel="noopener">
          Mirá el proceso de la Torta Cappuccina en Instagram <Icon name="arrow" size={16} />
        </a>
      </div>
    </section>
  );
}
