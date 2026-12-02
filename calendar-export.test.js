const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');
const X = require('./calendar-export.js');

test('five-year export groups consecutive shifts, preserves leap days and includes travel', () => {
  const rotation = { unit: 'days', anchor: '2024-02-28', shift: 'day-night', blocks: [{ duration: 14, status: 'work' }, { duration: 28, status: 'home' }] };
  const first = E.parseDate('2024-01-01'), end = E.parseDate('2029-01-01');
  const events = X.collect(first, end, day => {
    const info = E.resolve(rotation, day);
    return { summary: info.status === 'work' ? info.shift : 'home', color: 'green', colorId: '10' };
  }, day => day === E.parseDate('2024-02-28') ? { summary: 'travel', color: 'orange', colorId: '6' } : null);
  const work = events.filter(event => event.summary === 'day' || event.summary === 'night');
  assert.ok(work.some(event => event.start === E.parseDate('2024-02-28') && event.end === E.parseDate('2024-03-06')));
  assert.ok(work.some(event => event.start === E.parseDate('2024-03-06') && event.end === E.parseDate('2024-03-13')));
  assert.equal(events.filter(event => event.summary === 'travel').length, 1);
  assert.equal(events.find(event => event.summary === 'travel').end, E.parseDate('2024-02-29'));
  assert.equal(events.filter(event => event.summary !== 'travel').reduce((n, event) => n + event.end - event.start, 0), end - first);
});

test('ICS escapes text, folds UTF-8 lines and uses exclusive all-day end dates', () => {
  const title = 'Naktinė pamaina, darbo vieta; ' + 'ø'.repeat(60) + '\nnext';
  const event = { start: E.parseDate('2024-02-29'), end: E.parseDate('2024-03-02'), summary: title, color: 'darkgreen', colorId: '10' };
  const content = X.ics([event], E.iso, new Date('2024-01-01T00:00:00Z'));
  assert.match(content, /DTSTART;VALUE=DATE:20240229\r\nDTEND;VALUE=DATE:20240302/);
  assert.match(content.replace(/\r\n /g, ''), /SUMMARY:Naktinė pamaina\\, darbo vieta\\; .*\\nnext/);
  for (const line of content.split('\r\n')) assert.ok(Buffer.byteLength(line, 'utf8') <= 75);
  assert.equal((content.match(/BEGIN:VEVENT/g) || []).length, 1);
  assert.equal(X.identity(event), X.identity({ ...event }));
});

test('share data excludes personal events, notes, crew and partner data', () => {
  const state = {
    rotation: { unit: 'days', anchor: '2024-01-01', shift: 'day', workLocation: 'custom', workLabel: 'Office', crew: 'private crew', transport: 'car', travelNotes: 'private note', blocks: [{ duration: 14, status: 'work', label: '' }, { duration: 14, status: 'home', label: '' }] },
    colors: { work: '#123456' }, events: [{ name: 'private event' }], partner: { anchor: 'private partner' },
    overrides: { '2024-01-03': { status: 'night', note: 'private exception note' } }
  };
  const result = X.shareData(state, 'month', '2024-01-01');
  const json = JSON.stringify(result);
  assert.doesNotMatch(json, /private/);
  assert.deepEqual(result.overrides, { '2024-01-03': { status: 'night' } });
  assert.equal(result.rotation.workLabel, 'Office');
  assert.equal(result.rotation.crew, '');
  assert.equal(result.rotation.travelNotes, '');
});

test('file sharing uses native support or reports that a download is needed', async () => {
  const file = { name: 'schedule.ics' };
  assert.equal(await X.shareFile(file, 'Calendar', {}), false);
  assert.equal(await X.shareFile(file, 'Calendar', { share() {}, canShare: () => false }), false);
  let shared;
  assert.equal(await X.shareFile(file, 'Calendar', {
    canShare: data => data.files[0] === file,
    share: async data => { shared = data; }
  }), true);
  assert.deepEqual(shared, { files: [file], title: 'Calendar' });
  await assert.rejects(X.shareFile(file, 'Calendar', {
    canShare: () => true,
    share: async () => { throw new Error('share failed'); }
  }), /share failed/);
});
