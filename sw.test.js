const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

test('offline navigation uses the correct cached language without storing shared query data', async () => {
  const handlers = {};
  const matched = [];
  const context = {
    URL, Response,
    self: {
      registration: { scope: 'https://example.test/rotation-calendar/' },
      location: { origin: 'https://example.test' },
      addEventListener(type, handler) { handlers[type] = handler; }
    },
    caches: { open: async () => ({ match: async key => { matched.push(key); return new Response('offline'); } }) },
    fetch: async () => { throw new Error('offline'); }
  };
  vm.runInNewContext(fs.readFileSync(require.resolve('./sw.js'), 'utf8'), context);
  for (const language of ['', 'en/', 'lt/', 'es/', 'pt/', 'da/', 'nl/', 'sv/', 'en/index.html', 'da/index.html']) {
    let response;
    handlers.fetch({
      request: { method: 'GET', mode: 'navigate', url: 'https://example.test/rotation-calendar/' + language + '?schedule=private' },
      respondWith(value) { response = value; }
    });
    assert.equal(await (await response).text(), 'offline');
  }
  assert.deepEqual(matched, ['', 'en/', 'lt/', 'es/', 'pt/', 'da/', 'nl/', 'sv/', 'en/', 'da/'].map(path => 'https://example.test/rotation-calendar/' + path));
  let intercepted = false;
  handlers.fetch({
    request: { method: 'GET', mode: 'cors', url: 'https://www.googleapis.com/calendar/v3/events' },
    respondWith() { intercepted = true; }
  });
  assert.equal(intercepted, false);
  let assetResponse;
  handlers.fetch({
    request: { method: 'GET', mode: 'cors', url: 'https://example.test/rotation-calendar/local-time.js?v=11' },
    respondWith(value) { assetResponse = value; }
  });
  assert.equal(await (await assetResponse).text(), 'offline');
  assert.equal(matched.at(-1), 'https://example.test/rotation-calendar/local-time.js');
  let artworkResponse;
  handlers.fetch({
    request: { method: 'GET', mode: 'cors', url: 'https://example.test/rotation-calendar/offshore-clean.jpg' },
    respondWith(value) { artworkResponse = value; }
  });
  assert.equal(await (await artworkResponse).text(), 'offline');
  assert.equal(matched.at(-1), 'https://example.test/rotation-calendar/offshore-clean.jpg');
  let gridResponse;
  handlers.fetch({
    request: { method: 'GET', mode: 'cors', url: 'https://example.test/rotation-calendar/offshore-grid.svg' },
    respondWith(value) { gridResponse = value; }
  });
  assert.equal(await (await gridResponse).text(), 'offline');
  assert.equal(matched.at(-1), 'https://example.test/rotation-calendar/offshore-grid.svg');
});

test('install fetches current assets instead of stale HTTP cache entries', async () => {
  const handlers = {};
  let requests;
  const context = {
    URL, Request,
    self: {
      registration: { scope: 'https://example.test/rotation-calendar/' },
      addEventListener(type, handler) { handlers[type] = handler; }
    },
    caches: { open: async () => ({ addAll: async items => { requests = items; } }) }
  };
  vm.runInNewContext(fs.readFileSync(require.resolve('./sw.js'), 'utf8'), context);
  let install;
  handlers.install({ waitUntil(value) { install = value; } });
  await install;
  assert.ok(requests.some(request => request.url === 'https://example.test/rotation-calendar/app.js'));
  assert.ok(requests.some(request => request.url === 'https://example.test/rotation-calendar/local-time.js'));
  assert.ok(requests.some(request => request.url === 'https://example.test/rotation-calendar/offshore-clean.jpg'));
  assert.ok(requests.some(request => request.url === 'https://example.test/rotation-calendar/offshore-grid.svg'));
  assert.ok(requests.every(request => request.cache === 'reload'));
});
