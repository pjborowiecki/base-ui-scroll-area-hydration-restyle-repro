import { hydrateRoot } from 'react-dom/client';
import { App } from './app';
import { properties } from './properties';

// The page's HTML declares the properties, so there is nothing left to register.
CSS.registerProperty = () => {};
hydrateRoot(document, <App head={properties} />);
