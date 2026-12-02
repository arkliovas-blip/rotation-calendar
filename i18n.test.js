const test = require('node:test');
const assert = require('node:assert/strict');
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
