import { renderToString } from 'react-dom/server';
import App from './App.jsx';
export { head } from './lib/seo.js';
export const render = () => renderToString(<App />);
