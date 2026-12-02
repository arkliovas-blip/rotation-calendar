(function (root, factory) {
  const engine = factory();
  if (typeof module === 'object' && module.exports) module.exports = engine;
  else root.RotationEngine = engine;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const DAY = 86400000;
  const statuses = ['work', 'home', 'day', 'night', 'travel-out', 'travel-home', 'mobilization', 'demobilization', 'training', 'standby', 'on-call', 'leave', 'sick', 'custom'];

  function parseDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) throw new Error('Choose a valid date.');
    const time = Date.parse(value + 'T00:00:00Z');
    if (!Number.isFinite(time) || new Date(time).toISOString().slice(0, 10) !== value) throw new Error('Choose a valid date.');
    return Math.floor(time / DAY);
  }
  function iso(day) { return new Date(day * DAY).toISOString().slice(0, 10); }
  function parsePattern(value) {
    const input = String(value).trim();
    if (!/^\d+(?:\s*(?:[-/,]|\s)\s*\d+)*$/.test(input)) throw new Error('Use positive whole numbers separated by hyphens, commas, slashes or spaces.');
    const values = input.split(/\s*[-/,]\s*|\s+/).map(Number);
    if (values.length < 2 || values.length > 100 || values.some(n => !Number.isSafeInteger(n) || n < 1 || n > 10000)) {
      throw new Error('Enter 2–100 blocks, each between 1 and 10,000.');
    }
    return values;
  }
  function validate(rotation) {
    parseDate(rotation.anchor);
    if (!['days', 'weeks'].includes(rotation.unit) || !Array.isArray(rotation.blocks) || rotation.blocks.length < 2 || rotation.blocks.length > 100) throw new Error('Invalid rotation.');
    rotation.blocks.forEach(block => {
      if (!Number.isInteger(block.duration) || block.duration < 1 || block.duration > 10000 || !statuses.includes(block.status)) throw new Error('Invalid rotation block.');
    });
    if (!['day', 'night', 'split', 'mixed', 'day-night', 'night-day'].includes(rotation.shift)) throw new Error('Invalid shift.');
    return rotation;
  }
  function resolve(rotation, day) {
    const anchor = parseDate(rotation.anchor);
    const factor = rotation.unit === 'weeks' ? 7 : 1;
    const lengths = rotation.blocks.map(block => block.duration * factor);
    const total = lengths.reduce((a, b) => a + b, 0);
    const position = ((day - anchor) % total + total) % total;
    let remaining = position;
    let index = 0;
    while (remaining >= lengths[index]) remaining -= lengths[index++];
    const block = rotation.blocks[index];
    const start = day - remaining;
    const blockEnd = start + lengths[index];
    const alternating = rotation.shift === 'day-night' || rotation.shift === 'night-day';
    const firstShift = rotation.shift === 'day-night' ? 'day' : 'night';
    let shift = block.status === 'day' ? 'day' : block.status === 'night' ? 'night' : alternating ? firstShift : rotation.shift;
    let end = blockEnd;
    if (block.status === 'work' && alternating) {
      const week = Math.floor(remaining / 7);
      if (week % 2) shift = firstShift === 'day' ? 'night' : 'day';
      end = Math.min(blockEnd, day + 7 - (remaining % 7));
    }
    return { status: block.status, label: block.label || '', index, dayOfBlock: remaining + 1, duration: lengths[index], start, end, shift };
  }
  function transitions(rotation, day, count) {
    const result = [];
    let cursor = day;
    for (let i = 0; i < count; i++) {
      const current = resolve(rotation, cursor);
      cursor = current.end;
      result.push({ day: cursor, ...resolve(rotation, cursor) });
    }
    return result;
  }
  return { DAY, statuses, parseDate, iso, parsePattern, validate, resolve, transitions };
});
