// Draws the link-preview cards (1200x630) in the site's own fonts with headless Chrome or Edge.
// Run `node tools/og-cards.mjs` after adding a project or changing its title or kicker, then commit assets/og/.
// Pages without a card of their own (and projects you haven't run this for) use home.png.
import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = join(root, 'assets/og');
const browser = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p));
if (!browser) throw new Error('Chrome or Edge not found; set CHROME to its path');

const read = (p) => readFileSync(join(root, p), 'utf8').replaceAll('\r\n', '\n');
const field = (text, key) => text.match(new RegExp(`^${key}: *(.+)$`, 'm'))?.[1].replace(/^(["'])(.*)\1$/, '$2');
const esc = (s) => s.replace(/[&<>]/g, (c) => `&#${c.charCodeAt(0)};`);
const font = readFileSync(join(root, 'static/fonts/wordmark.woff2')).toString('base64');

const page = (body) => `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Name; src: url(data:font/woff2;base64,${font}); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; background: #0a0a0a; color: #ededed; text-align: center;
  display: grid; align-content: center; justify-items: center; position: relative;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; letter-spacing: -0.04em; -webkit-font-smoothing: antialiased; }
.name { font: 400 96px/1.1 Name; letter-spacing: -0.03em; white-space: nowrap; }
.bio { font-size: 34px; line-height: 1.25; color: #a3a3a3; margin-top: 32px; }
.title { font-weight: 700; line-height: 1; max-width: 1060px; }
.kicker { font-size: 34px; color: #a3a3a3; margin-top: 30px; }
.small { position: absolute; top: 56px; font-size: 36px; }
</style><body>${body}</body>`;

const home = read('content/_index.md');
const bio = home.split(/^---$/m)[2].trim();
const cards = { home: `<p class="name">Shreyas Suman</p><p class="bio">${esc(bio)}</p>` };
for (const d of readdirSync(join(root, 'content/projects'), { withFileTypes: true })) {
  if (!d.isDirectory()) continue;
  const md = read(`content/projects/${d.name}/index.md`);
  const title = field(md, 'title');
  const size = Math.min(170, Math.round(1900 / title.length));
  cards[d.name] = `<p class="name small">Shreyas Suman</p><p class="title" style="font-size:${size}px">${esc(title)}</p>` +
    `<p class="kicker">${esc(field(md, 'kicker') ?? 'Project')}</p>`;
}

const tmp = mkdtempSync(join(tmpdir(), 'og-'));
mkdirSync(out, { recursive: true });
try {
  await Promise.all(Object.entries(cards).map(async ([name, body]) => {
    const html = join(tmp, `${name}.html`);
    writeFileSync(html, page(body));
    await promisify(execFile)(browser, [
      '--headless', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1200,630',
      `--user-data-dir=${join(tmp, name)}`, `--screenshot=${join(out, `${name}.png`)}`, pathToFileURL(html).href,
    ], { timeout: 45000 });
    console.log(`assets/og/${name}.png`);
  }));
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
