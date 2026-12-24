const NAMES = ['x-start', 'x-end', 'y-start', 'y-end'].map((edge) => `--scroll-area-overflow-${edge}`);

export const properties = (
  <style>
    {NAMES.map((name) => `@property ${name}{syntax:'<length>';inherits:false;initial-value:0px}`).join('')}
  </style>
);
