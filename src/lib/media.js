// Fotos: archivos en src/fotos/ (versión de 800 px .webp y una -sm.webp de 480 px para celulares).
// Vite les pone hash al compilar; en la vista previa (VITE_PREVIEW) quedan embebidas en el HTML.
const files = import.meta.glob('../fotos/*.webp', { eager: true, import: 'default' });
const byName = Object.fromEntries(Object.entries(files).map(([k, v]) => [k.split('/').pop(), v]));
const PREVIEW = !!import.meta.env.VITE_PREVIEW;
export const mediaUrl = (path, size) => {
  if (!path) return null;
  if (/^https?:\/\//.test(path)) return path;
  const name = path;
  return byName[name] || byName[path] || null;
};
