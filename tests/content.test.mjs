import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const body = JSON.parse(await readFile(new URL('../src/content/legacy-body.json', import.meta.url), 'utf8')).html;
const pageBodies = JSON.parse(await readFile(new URL('../src/content/legacy-pages.json', import.meta.url), 'utf8'));
const managedInteractions = await readFile(new URL('../public/legacy.js', import.meta.url), 'utf8');
const projectDetailPage = await readFile(new URL('../src/app/projects/[projectSlug]/page.tsx', import.meta.url), 'utf8');

test('the complete legacy website was preserved across eight public pages', () => {
  const pages = [...body.matchAll(/data-page="([a-z]+)"/g)].map((match) => match[1]);
  assert.deepEqual([...new Set(pages)], ['index', 'about', 'sectors', 'projects', 'capabilities', 'digital', 'hse', 'contact']);
});

test('each Next.js route renders only its matching original HTML page', () => {
  const expected = ['index', 'about', 'sectors', 'projects', 'capabilities', 'digital', 'hse', 'contact'];
  assert.deepEqual(Object.keys(pageBodies), expected);
  for (const slug of expected) {
    const pages = [...pageBodies[slug].matchAll(/data-page="([a-z]+)"/g)].map((match) => match[1]);
    assert.deepEqual(pages, [slug]);
    assert.match(pageBodies[slug], new RegExp(`class="[^"]*gb-page[^"]*on[^"]*" data-page="${slug}"`));
  }
});

test('embedded binary assets were externalized for cacheability', () => {
  assert.equal(body.includes('data:image'), false);
  assert.match(body, /\/legacy-assets\/[a-f0-9]+\.(?:png|jpg)/);
});

test('internal links use crawlable Next.js routes', () => {
  assert.equal(body.includes('href="about.html"'), false);
  assert.match(body, /href="\/about"/);
  assert.match(body, /href="\/projects"/);
});

test('the browser favicon is the exact PNG embedded by the original HTML importer', async () => {
  const [favicon, importedSourceIcon, appIcon] = await Promise.all([
    readFile(new URL('../public/favicon.png', import.meta.url)),
    readFile(new URL('../public/legacy-assets/8f747a33aad82dbc.png', import.meta.url)),
    readFile(new URL('../src/app/icon.png', import.meta.url)),
  ]);
  assert.deepEqual(favicon, importedSourceIcon);
  assert.deepEqual(appIcon, importedSourceIcon);
});

test('admin-managed projects populate both public project surfaces', () => {
  assert.match(managedInteractions, /projectPanel\.innerHTML = projects\.map/);
  assert.match(managedInteractions, /projects\.find\(function \(project\) \{ return project\.featured; \}\) \|\| projects\[0\]/);
  assert.match(managedInteractions, /flagshipLink\.href = '\/projects\/' \+ featuredProject\.slug/);
  assert.match(managedInteractions, /flagshipImage\.src = assetUrl\(featuredProject\.heroImageUrl\)/);
  assert.match(projectDetailPage, /export const dynamic = 'force-dynamic'/);
});
