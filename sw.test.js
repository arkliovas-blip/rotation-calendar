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
});
