import { createContext, useContext } from 'react';
import contenido from '../data/contenido.json';

// Todo el contenido del sitio (menú real de Fudo, textos, horarios, fotos) vive en src/data/contenido.json.
const Ctx = createContext(contenido);
export function DataProvider({ children }) {
  return <Ctx.Provider value={contenido}>{children}</Ctx.Provider>;
}
export const useData = () => useContext(Ctx);
export const useSettings = () => useContext(Ctx).settings;
