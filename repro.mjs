import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname } from 'node:path';
import { chromium } from 'playwright';

const CPU_SLOWDOWN = 4;
const RUNS = 9;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript' };

const server = createServer(async ({ url }, response) => {
  try {
    const body = await readFile(`dist${url}`);
    // The script arrives after the browser has painted the server's HTML, as on a real page.
    if (url.endsWith('.js')) await new Promise((resolve) => setTimeout(resolve, 500));
    response.writeHead(200, { 'content-type': TYPES[extname(url)] }).end(body);
  } catch {
    response.writeHead(404).end();
  }
}).listen(0);
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
const median = (values) => values.toSorted((a, b) => a - b)[Math.floor(values.length / 2)];

const measure = async (name) => {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const client = await page.context().newCDPSession(page);
  await client.send('Emulation.setCPUThrottlingRate', { rate: CPU_SLOWDOWN });
  await browser.startTracing(page, { categories: ['devtools.timeline', 'loading'] });
  await page.goto(`${origin}/${name}.html`);
  await page.waitForFunction(() =>
    document.querySelector('.viewport').style.getPropertyValue('--scroll-area-overflow-y-end'),
  );
  await page.waitForTimeout(300);
  const { traceEvents } = JSON.parse(await browser.stopTracing());
  await page.close();
  if (errors.length > 0) throw new Error(errors.join('\n'));

  const painted = traceEvents.findLast((event) => event.name === 'firstContentfulPaint');

  return traceEvents
    .filter(({ name: event, pid, ts }) => event === 'UpdateLayoutTree' && pid === painted.pid && ts > painted.ts)
    .reduce((sum, { dur = 0 }) => sum + dur / 1000, 0);
};

const results = { registered: [], declared: [] };
await measure('registered');
for (let run = 0; run < RUNS; run += 1) {
  for (const name of Object.keys(results)) results[name].push(await measure(name));
}

console.log(`Recalculate Style after first paint, Chromium ${browser.version()}, ${CPU_SLOWDOWN}x CPU slowdown, ${RUNS} runs`);
for (const [name, values] of Object.entries(results)) {
  console.log(
    `${name.padEnd(10)} median ${median(values).toFixed(1)} ms (${Math.min(...values).toFixed(1)}-${Math.max(...values).toFixed(1)})`,
  );
}

await browser.close();
server.close();
