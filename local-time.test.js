'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { formatOffset, formatClock, nextClockChange } = require('./local-time');

function inZone(zone, now) {
  const script = "const c=require('./local-time').nextClockChange(new Date(process.argv[1])); console.log(JSON.stringify(c));";
  const result = spawnSync(process.execPath, ['-e', script, now], {
    cwd: __dirname, env: { ...process.env, TZ: zone }, encoding: 'utf8'
  });
  assert.equal(result.status, 0, result.stderr);
  return JSON.parse(result.stdout);
}

test('finds the next local time change, including the instant and direction', () => {
  assert.deepEqual(inZone('Europe/Oslo', '2027-01-01T12:00:00Z'), {
    at: '2027-03-28T01:00:00.000Z', from: -60, to: -120
  });
  assert.deepEqual(inZone('Europe/Oslo', '2027-03-28T01:00:00Z'), {
    at: '2027-10-31T01:00:00.000Z', from: -120, to: -60
  });
  assert.deepEqual(inZone('Australia/Lord_Howe', '2027-03-01T00:00:00Z'), {
    at: '2027-04-03T15:00:00.000Z', from: -660, to: -630
  });
});

test('reports no upcoming change in a fixed-offset zone and formats offsets', () => {
  assert.equal(inZone('Asia/Kolkata', '2027-01-01T00:00:00Z'), null);
  assert.equal(formatOffset(-330), 'UTC+05:30');
  assert.equal(formatOffset(210), 'UTC-03:30');
  assert.equal(formatOffset(0), 'UTC+00:00');
  assert.throws(() => nextClockChange(new Date(NaN)), /Invalid date/);
});

test('clock uses HH:MM:SS even where local punctuation normally differs', () => {
  for (const locale of ['en-GB', 'nb-NO', 'lt-LT', 'es-ES', 'pt-PT', 'da-DK', 'nl-NL', 'sv-SE']) {
    assert.match(formatClock(new Date(), locale), /^\d{2}:\d{2}:\d{2}$/, locale);
  }
});
