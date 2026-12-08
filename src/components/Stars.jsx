// Estrellas de solo lectura (admite medias estrellas)
export default function Stars({ value = 0, size = 16, label }) {
  return (
    <span className="stars" role="img" aria-label={label || `${String(value).replace('.', ',')} de 5 estrellas`} style={{ '--s': `${size}px` }}>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.max(0, Math.min(1, value - (i - 1)));
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
            <defs>
              <linearGradient id={`sg${i}-${Math.round(fill * 100)}`}>
                <stop offset={`${fill * 100}%`} stopColor="currentColor" />
                <stop offset={`${fill * 100}%`} stopColor="currentColor" stopOpacity="0.22" />
              </linearGradient>
            </defs>
            <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" fill={`url(#sg${i}-${Math.round(fill * 100)})`} />
          </svg>
        );
      })}
    </span>
  );
}
