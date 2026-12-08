import SplitText from './reactbits/SplitText.jsx';
export default function SectionHead({ kicker, title, id, children, light = false, align = 'left' }) {
  return (
    <div className={`shead shead--${align} ${light ? 'shead--light' : ''}`}>
      {kicker && <p className={`kicker ${light ? 'kicker--light' : ''}`}>{kicker}</p>}
      <h2 id={id} className="shead__title">
        <SplitText tag="span" text={title} splitType="words" effect="rise" delay={60} duration={0.8} textAlign={align} />
      </h2>
      {children && <div className="shead__lead">{children}</div>}
    </div>
  );
}
