import { createContext, useContext } from 'react';
import { google, reviewsSnapshot } from '../data/static.js';

// Estado inicial (y del prerender): datos verificados a mano en Google Maps + copia textual
// de las reseñas visibles en Google Maps.
const base = {
  source: 'snapshot',
  rating: google.rating,
  count: google.count,
  distribution: google.distribution,
  reviews: reviewsSnapshot,
  mapsUrl: google.mapsUrl
};
const Ctx = createContext(base);

export function ReviewsProvider({ children }) {
  return <Ctx.Provider value={base}>{children}</Ctx.Provider>;
}
export const useReviews = () => useContext(Ctx);
