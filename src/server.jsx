import { renderToString } from 'react-dom/server';
import { App } from './app';
import { properties } from './properties';

const page = (head, script) =>
  `<!doctype html>${renderToString(<App head={head} />).replace('</body>', `<script type="module" src="/${script}.js"></script></body>`)}`;

export const registered = page(null, 'registered');
export const declared = page(properties, 'declared');
