const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function rotation(pattern, unit, anchor = '2024-02-28') {
  return { unit, anchor, shift: 'day', blocks: E.parsePattern(pattern).map((duration, i) => ({ duration, status: i % 2 ? 'home' : 'work' })) };
}
test('parses valid patterns and rejects malformed input', () => {
  for (const input of ['2-3-2-5-6', '2 / 3 / 2 / 5 / 6', '2,3,2,5,6', '2 3 2 5 6']) assert.deepEqual(E.parsePattern(input), [2, 3, 2, 5, 6]);
  for (const input of ['2--4', '-2-4', '2-0', '2-a', '2,', '2.5-4', '2']) assert.throws(() => E.parsePattern(input));
});
test('all requested patterns share the same engine and preserve block lengths across cycle boundaries', () => {
  const examples = [['14-14','days'],['14-21','days'],['14-28','days'],['21-21','days'],['28-28','days'],['1-1','weeks'],['2-3','weeks'],['2-4','weeks'],['1-1-1-1','weeks'],['2-3-2-4','weeks'],['2-4-2-4','weeks'],['2-3-2-5-6','weeks'],['14-21-14-28','days']];
  for (const [pattern, unit] of examples) {
    const r = rotation(pattern, unit), anchor = E.parseDate(r.anchor), factor = unit === 'weeks' ? 7 : 1;
    E.validate(r);
    let offset = 0;
    r.blocks.forEach((block, index) => {
      const length = block.duration * factor;
      assert.equal(E.resolve(r, anchor + offset).index, index);
      assert.equal(E.resolve(r, anchor + offset).dayOfBlock, 1);
      assert.equal(E.resolve(r, anchor + offset + length - 1).dayOfBlock, length);
      offset += length;
    });
    assert.equal(E.resolve(r, anchor + offset).index, 0);
    assert.equal(E.resolve(r, anchor - 1).index, r.blocks.length - 1);
  }
});
test('odd block cycles repeat explicitly configured statuses rather than silently flipping them', () => {
  const r = rotation('2-3-2-5-6', 'weeks'), anchor = E.parseDate(r.anchor);
  assert.equal(E.resolve(r, anchor + 125).status, 'work');
  assert.equal(E.resolve(r, anchor + 126).status, 'work');
  r.blocks[4].status = 'training';
  assert.equal(E.resolve(r, anchor - 1).status, 'training');
});
test('weekly shift sequences alternate within work blocks in either direction', () => {
  const anchor = E.parseDate('2024-02-28');
  for (const [mode, first, second] of [['night-day', 'night', 'day'], ['day-night', 'day', 'night']]) {
    const r = { unit: 'weeks', anchor: '2024-02-28', shift: mode, blocks: [{ duration: 2, status: 'work' }, { duration: 4, status: 'home' }] };
    E.validate(r);
    for (let day = 0; day < 7; day++) assert.equal(E.resolve(r, anchor + day).shift, first);
    for (let day = 7; day < 14; day++) assert.equal(E.resolve(r, anchor + day).shift, second);
    assert.equal(E.resolve(r, anchor + 7).end, anchor + 14);
    assert.equal(E.resolve(r, anchor + 14).status, 'home');
    assert.equal(E.resolve(r, anchor + 14).shift, first);
  }
});
test('date arithmetic handles leap days and negative offsets', () => {
  const r = rotation('1-1', 'days');
  assert.equal(E.iso(E.parseDate('2024-02-28') + 1), '2024-02-29');
  assert.equal(E.resolve(r, E.parseDate('2024-02-27')).status, 'home');
  assert.equal(E.resolve(r, E.parseDate('2024-03-01')).status, 'work');
  assert.throws(() => E.parseDate('2023-02-29'));
});
