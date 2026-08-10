import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'cheerio';

const here = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(here, '..');
const sourcePath = process.argv[2] ?? resolve(projectRoot, '../globalbuilders/index.html');
const publicDir = join(projectRoot, 'public/legacy-assets');
const contentDir = join(projectRoot, 'src/content');
const cssPath = join(projectRoot, 'src/app/legacy.css');
// The runtime file contains Next.js/CMS integration maintained by hand. Keep a
// refreshed copy of the source interactions beside it for comparison instead
// of overwriting those integrations.
const scriptPath = join(projectRoot, 'public/legacy-source.js');

const mimeExtensions = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/svg+xml': '.svg',
  'video/mp4': '.mp4',
};

await mkdir(publicDir, { recursive: true });
await mkdir(contentDir, { recursive: true });

let html = await readFile(sourcePath, 'utf8');
const assetManifest = {};
const faviconMatch = html.match(
  /<link[^>]+rel=["']icon["'][^>]+href=["']data:image\/png;base64,([^"']+)["']/i,
);
if (!faviconMatch) throw new Error('The source site does not contain its PNG favicon.');
const faviconBytes = Buffer.from(faviconMatch[1].replace(/\s/g, ''), 'base64');
await writeFile(join(projectRoot, 'src/app/icon.png'), faviconBytes);
await writeFile(join(projectRoot, 'public/favicon.png'), faviconBytes);

html = html.replace(
  /data:((?:image\/[a-zA-Z0-9.+-]+)|(?:video\/mp4));base64,([A-Za-z0-9+/=\r\n]+)/g,
  (full, mime, encoded) => {
    const bytes = Buffer.from(encoded.replace(/\s/g, ''), 'base64');
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 16);
    const extension = mimeExtensions[mime] ?? extname(full) ?? '.bin';
    const filename = `${hash}${extension}`;
    assetManifest[filename] = { mime, bytes: bytes.length };
    writeFile(join(publicDir, filename), bytes);
    return `/legacy-assets/${filename}`;
  },
);

const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/i);
if (!styleMatch) throw new Error('The source site does not contain an inline stylesheet.');

const bodyMatch = html.match(/<body>([\s\S]*?)<\/body>/i);
if (!bodyMatch) throw new Error('The source site does not contain a body.');

let body = bodyMatch[1];
const scripts = [];
body = body.replace(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi, (_full, source) => {
  scripts.push(source);
  return '';
});

body = body
  .replace(/<link\s+rel="preload"[^>]+>/gi, '')
  .replace(/href="([a-z]+)\.html(#([a-z-]+))?"/gi, (_full, page, _hash, anchor) => {
    const path = page === 'index' ? '/' : `/${page}`;
    return `href="${path}${anchor ? `#${anchor}` : ''}"`;
  })
  .replace(/href="Global-Builders-Company-Profile\.pdf"/g, 'href="/Global-Builders-Company-Profile.pdf"');

const generatedBanner = `/* Generated from ${sourcePath}. Run npm run import:legacy to refresh. */\n`;
await writeFile(cssPath, generatedBanner + styleMatch[1].trim() + '\n');
await writeFile(
  join(contentDir, 'legacy-body.json'),
  JSON.stringify({ html: body.trim() }),
);
const pageSlugs = [
  'index',
  'about',
  'sectors',
  'projects',
  'capabilities',
  'digital',
  'hse',
  'contact',
];
const pageBodies = {};
for (const slug of pageSlugs) {
  const pageDocument = load(body.trim(), null, false);
  pageDocument('.gb-page').each((_index, element) => {
    const page = pageDocument(element);
    if (page.attr('data-page') !== slug) page.remove();
    else page.addClass('on');
  });
  pageBodies[slug] = pageDocument.root().html();
}
await writeFile(
  join(contentDir, 'legacy-pages.json'),
  JSON.stringify(pageBodies),
);
await writeFile(scriptPath, generatedBanner + scripts.join('\n\n') + '\n');
await writeFile(
  join(contentDir, 'legacy-assets.json'),
  JSON.stringify(assetManifest, null, 2) + '\n',
);

console.log(
  `Imported the original favicon, ${Object.keys(assetManifest).length} unique assets, ${scripts.length} scripts, the full body, and ${pageSlugs.length} separate page fragments.`,
);
