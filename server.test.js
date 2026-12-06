'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('./server');

test('serves the application and license but rejects uploads and server files', async t => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const origin = 'http://127.0.0.1:' + server.address().port;
  const index = await fetch(origin + '/');
  assert.equal(index.status, 200);
  assert.match(await index.text(), /Skiftkalender/);
  for (const language of ['en', 'lt', 'es', 'pt', 'da', 'nl', 'sv']) {
    const page = await fetch(origin + '/' + language + '/');
    assert.equal(page.status, 200);
    assert.match(await page.text(), new RegExp(`<html lang="${language}">`));
    assert.equal((await fetch(origin + '/' + language + '/index.html')).status, 200);
  }
  for (const path of ['/pdf.css', '/calendar-export.js', '/local-time.js', '/google-config.js', '/manifest.webmanifest', '/sw.js', '/icons/icon-192.png', '/icons/icon-512.png', '/sitemap.xml', '/vendor/html2canvas.min.js', '/vendor/jspdf.umd.min.js', '/seo-pages.css']) {
    assert.equal((await fetch(origin + path)).status, 200);
  }
  const seoSlugs = JSON.parse(require('node:fs').readFileSync(require('node:path').join(__dirname, 'seo-keywords.json'), 'utf8')).map(page => page.slug);
  for (const page of seoSlugs) {
    const response = await fetch(origin + '/' + page + '/');
    assert.equal(response.status, 200);
    assert.match(await response.text(), /<h1>/);
    assert.equal((await fetch(origin + '/' + page + '/index.html')).status, 200);
  }
  const artwork = await fetch(origin + '/offshore-hero.jpg');
  assert.equal(artwork.status, 200);
  assert.equal(artwork.headers.get('content-type'), 'image/jpeg');
  const background = await fetch(origin + '/offshore-background.png');
  assert.equal(background.status, 200);
  assert.equal(background.headers.get('content-type'), 'image/png');
  const cleanBackground = await fetch(origin + '/offshore-clean.jpg');
  assert.equal(cleanBackground.status, 200);
  assert.equal(cleanBackground.headers.get('content-type'), 'image/jpeg');
  const completeBackground = await fetch(origin + '/offshore-complete.png');
  assert.equal(completeBackground.status, 200);
  assert.equal(completeBackground.headers.get('content-type'), 'image/png');
  const scene = await fetch(origin + '/offshore-scene.png');
  assert.equal(scene.status, 200);
  assert.equal(scene.headers.get('content-type'), 'image/png');
  const grid = await fetch(origin + '/offshore-grid.svg');
  assert.equal(grid.status, 200);
  assert.equal(grid.headers.get('content-type'), 'image/svg+xml');
  assert.equal((await fetch(origin + '/LICENSE')).status, 200);
  assert.equal((await fetch(origin + '/robots.txt')).status, 200);
  for (const path of ['/server.js', '/package.json', '/engine.test.js', '/seo-keywords.json', '/build-pages.js']) {
    assert.equal((await fetch(origin + path)).status, 404);
  }
  assert.equal((await fetch(origin + '/', { method: 'POST' })).status, 405);
});
