const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
require('./i18n.js');

test('English, Norwegian Bokmål and Lithuanian translate interface and dynamic text', () => {
  const { translate } = globalThis.SkiftkalenderI18n;
  assert.equal(translate('en', 'Rotation calendar'), 'Rotation calendar');
  assert.equal(translate('nb', 'Rotation calendar'), 'Rotasjonskalender');
  assert.equal(translate('lt', 'Rotation calendar'), 'Rotacijų kalendorius');
  assert.equal(translate('nb', 'SHIFT CALENDAR'), 'SKIFTKALENDER');
  assert.equal(translate('lt', 'SHIFT CALENDAR'), 'PAMAINŲ KALENDORIUS');
  assert.equal(translate('nb', '2 Months'), '2 måneder');
  assert.equal(translate('lt', '6 Months'), '6 mėnesiai');
  assert.equal(translate('lt', 'Print calendar or save as PDF'), 'Spausdinti kalendorių arba išsaugoti PDF formatu');
  assert.equal(translate('nb', 'Landscape'), 'Liggende');
  assert.equal(translate('lt', 'Portrait'), 'Vertikaliai');
  assert.equal(translate('nb', 'Forest'), 'Skog');
  assert.equal(translate('lt', 'Background image'), 'Fono paveikslėlis');
  assert.equal(translate('nb', 'Onshore / office'), 'På land / kontor');
  assert.equal(translate('lt', 'Work location'), 'Darbo vieta');
  assert.equal(translate('en', 'Day → Night (weekly)'), 'Day → Night (weekly)');
  assert.equal(translate('nb', 'Day → Night (weekly)'), 'Dag → natt (ukentlig)');
  assert.equal(translate('lt', 'Night → Day (weekly)'), 'Naktis → diena (kas savaitę)');
  assert.equal(translate('nb', 'Shift change'), 'Skiftbytte');
  assert.equal(translate('lt', 'Shift change'), 'Pamainos pasikeitimas');
  assert.equal(translate('nb', 'Animate personal event markers'), 'Animer markører for personlige hendelser');
  assert.equal(translate('lt', 'Animate personal event markers'), 'Mirksintys asmeninių įvykių žymekliai');
  assert.equal(translate('lt', 'Day {day} of {total}', { day: 6, total: 14 }), '6 diena iš 14');
  assert.equal(translate('nb', '{count} days', { count: 8 }), '8 dager');
});

test('unknown keys and missing template values remain visible', () => {
  const { translate } = globalThis.SkiftkalenderI18n;
  assert.equal(translate('lt', 'unknown'), 'unknown');
  assert.equal(translate('lt', 'Day {day} of {total}', { day: 6 }), '6 diena iš {total}');
});

test('new workflow and privacy copy is translated in every supported language', () => {
  const { translate } = globalThis.SkiftkalenderI18n;
  const keys = [
    'Free offshore shift and rotation calendar',
    'Create an offshore schedule with 14/28, 14/21, 2/4 or a custom rotation. Download a PDF or import an ICS file into Apple Calendar on iPhone, Google Calendar or Outlook.',
    'No account required. Data stays in this tab; use offline after the first successful online visit.',
    'Create my rotation', 'View calendar', 'More options',
    'On a phone, use More options to show theme, save, paper orientation and the other top controls.',
    'Personal events are excluded from share links and ICS files. PDFs may show event markers.'
  ];
  for (const language of ['nb', 'lt', 'es', 'pt', 'da', 'nl', 'sv']) {
    for (const key of keys) assert.notEqual(translate(language, key), key, `${language}: ${key}`);
  }
});

test('search description is available in every supported language', () => {
  const { translate } = globalThis.SkiftkalenderI18n;
  const description = 'Create a shift calendar or skiftkalender, plan your work rotation schedule and print it as a one-page PDF. Free and open source.';
  for (const language of ['nb', 'lt', 'es', 'pt']) {
    assert.notEqual(translate(language, description), description);
  }
});

test('Spanish and Portuguese translate calendar controls, messages and templates', () => {
  const { translate } = globalThis.SkiftkalenderI18n;
  assert.equal(translate('es', 'Rotation calendar'), 'Calendario de rotación');
  assert.equal(translate('pt', 'Rotation calendar'), 'Calendário de rotação');
  assert.equal(translate('es', 'Print calendar or save as PDF'), 'Imprimir calendario o guardar como PDF');
  assert.equal(translate('pt', 'Paper orientation'), 'Orientação da página');
  assert.equal(translate('es', 'Day {day} of {total}', { day: 6, total: 14 }), 'Día 6 de 14');
  assert.equal(translate('pt', '{count} days', { count: 8 }), '8 dias');
  assert.equal(translate('es', 'Choose a valid date.'), 'Elige una fecha válida.');
  assert.equal(translate('pt', 'Preferences could not be saved.'), 'Não foi possível guardar as preferências.');
});

test('export and sharing controls have translations in all supported languages', () => {
  const { translate } = globalThis.SkiftkalenderI18n;
  for (const language of ['nb', 'lt', 'es', 'pt']) {
    for (const key of ['Export and share', 'Years to export', 'Generate share link', 'Share PDF', 'Connect to Google']) {
      assert.notEqual(translate(language, key), key, `${language}: ${key}`);
    }
  }
});

test('Google Calendar import instructions are translated in all supported languages', () => {
  const { translate } = globalThis.SkiftkalenderI18n;
  const instructions = [
    'How to import into Google Calendar',
    'Choose the years and home-day option above, then download the ICS file.',
    'On a computer, open Google Calendar and sign in.',
    'Open Settings, then Import & export.',
    'Select the downloaded ICS file, choose a calendar, and click Import.',
    'This is a one-time import. Later changes are not synced automatically.',
    'Open Google Calendar in a new tab',
    'Direct Google Calendar export is not configured. Use the ICS import instructions.'
  ];
  for (const language of ['nb', 'lt', 'es', 'pt', 'da', 'nl', 'sv']) {
    for (const key of instructions) assert.notEqual(translate(language, key), key, `${language}: ${key}`);
  }
});

test('clock and time-change messages are translated with their values in every language', () => {
  const { translate } = globalThis.SkiftkalenderI18n;
  const keys = [
    'Local date and time',
    'Move clock with pointer or arrow keys',
    'Device time zone',
    'Time zone: {zone}',
    'Next clock change (local time after change): {date} · {from} → {to}',
    'No local clock change found in the next two years.'
  ];
  for (const language of ['nb', 'lt', 'es', 'pt', 'da', 'nl', 'sv']) {
    for (const key of keys) {
      const result = translate(language, key);
      assert.notEqual(result, key, `${language}: ${key}`);
      assert.deepEqual((result.match(/\{\w+\}/g) || []).sort(), (key.match(/\{\w+\}/g) || []).sort(), `${language}: ${key}`);
    }
  }
});

test('every help paragraph is translated in all supported languages', () => {
  const { translate } = globalThis.SkiftkalenderI18n;
  const html = fs.readFileSync(require.resolve('./index.html'), 'utf8');
  const help = html.match(/<dialog id="help-dialog"[\s\S]*?<\/dialog>/);
  assert.ok(help, 'Help dialog is missing');
  const paragraphs = [...help[0].matchAll(/<p>([^<]+)<\/p>/g)].map(match => match[1]);
  assert.ok(paragraphs.length > 0, 'Help instructions are missing');
  for (const language of ['nb', 'lt', 'es', 'pt', 'da', 'nl', 'sv']) {
    for (const paragraph of paragraphs) assert.notEqual(translate(language, paragraph), paragraph, `${language}: ${paragraph}`);
    assert.notEqual(translate(language, 'Help'), 'Help', language);
  }
});

test('Danish, Dutch and Swedish cover existing translation keys and preserve placeholders', () => {
  const context = {};
  const source = fs.readFileSync(require.resolve('./i18n.js'), 'utf8')
    .replace('  const dictionaries =', '  globalThis.testRows = { rows, northernRows }; const dictionaries =');
  vm.runInNewContext(source, context);
  const translated = new Map(context.testRows.northernRows.map(row => [row[0], row]));
  for (const [key] of context.testRows.rows) {
    const row = translated.get(key);
    assert.ok(row, `Missing translation: ${key}`);
    const placeholders = (key.match(/\{\w+\}/g) || []).sort().join(',');
    for (let index = 1; index <= 3; index++) {
      assert.ok(row[index], `Missing language ${index} for ${key}`);
      assert.equal((row[index].match(/\{\w+\}/g) || []).sort().join(','), placeholders, key);
    }
  }
  const { translate } = globalThis.SkiftkalenderI18n;
  assert.equal(translate('da', 'Day {day} of {total}', { day: 2, total: 14 }), 'Dag 2 af 14');
  assert.equal(translate('nl', 'Rotation calendar'), 'Rotatiekalender');
  assert.equal(translate('sv', 'Download PDF'), 'Ladda ner PDF');
});
