import { mediaUrl } from '../lib/media.js';

// Foto real (public/fotos/), o un espacio claramente identificado para la foto original.
export default function Photo({ path, alt, label, className = '', sizes = '(max-width: 700px) 100vw, 50vw', eager = false, ratio }) {
  const style = ratio ? { aspectRatio: ratio } : undefined;
  if (!path)
    return (
      <div className={`photo photo--empty ${className}`} style={style} role="img" aria-label={`Espacio reservado para una foto original de Bruma: ${label || alt || ''}`}>
        <span className="photo__tag">Foto pendiente</span>
        {label && <span className="photo__label">{label}</span>}
      </div>
    );
  return (
    <div className={`photo ${className}`} style={style}>
      <img
        src={mediaUrl(path)}
        
        sizes={sizes}
        alt={alt || ''}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
      />
    </div>
  );
}
