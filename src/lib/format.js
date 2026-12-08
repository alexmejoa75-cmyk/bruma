export const fmtPrice = (n) =>
  n == null ? '' : '$ ' + Number(n).toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
export const fmtRating = (n) => (n == null ? '' : Number(n).toFixed(1).replace('.', ','));
export const DAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
export const norm = (s) =>
  String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

export function waLink(e164, text) {
  const n = String(e164 || '').replace(/\D/g, '');
  if (!n) return null;
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

// Agrupa las tortas por pedido por sabor (los tamaños vienen en el nombre original).
const KEYS = ['pistacho', 'palta', 'arandanos', 'key lime', 'marquise', 'chocotorta', 'ny', 'nuez', 'patagonia', 'ddl', 'capu', 'cafe', 'cumple'];
export function groupCakes(products) {
  const groups = new Map();
  for (const p of products) {
    const n = norm(p.name);
    const key = KEYS.find((k) => (k === 'ny' ? /\bny\b/.test(n) : n.includes(k))) || n;
    const size = (/(\d{2})\s*cm/i.exec(p.name) || [])[1] || null;
    const base = p.name
      .replace(/[\s\-–]*(torta\s+)?(mediana|extra grande|grande|xl)?[\s\-–]*\d{2}\s*cm.*$/i, '')
      .replace(/[\s\-–]+$/, '')
      .replace(/\s+torta$/i, '');
    if (!groups.has(key)) groups.set(key, { key, title: base, description: null, items: [], image: null, featured: false, available: false });
    const g = groups.get(key);
    g.items.push({ ...p, size });
    if (!g.description && p.description) g.description = p.description;
    if (!g.image && p.image_path) g.image = { path: p.image_path, alt: p.image_alt };
    g.featured ||= p.featured;
    g.available ||= p.available;
  }
  return [...groups.values()];
}
