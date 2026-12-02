'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
require('./i18n.js');

test('each static language page has reciprocal metadata, content and shared assets', () => {
  const base = 'https://arkliovas-blip.github.io/rotation-calendar/';
  const languages = ['nb', 'en', 'lt', 'es', 'pt', 'da', 'nl', 'sv'];
  const headings = {
    nb: 'Hva er en skiftkalender?', en: 'What is a shift calendar?',
    lt: 'Kas yra pamainų kalendorius?', es: '¿Qué es un calendario de turnos?',
    pt: 'O que é um calendário de turnos?', da: 'Hvad er en skifteholdskalender?',
    nl: 'Wat is een ploegendienstkalender?', sv: 'Vad är en skiftkalender?'
  };
  const sitemap = fs.readFileSync(path.join(__dirname, 'sitemap.xml'), 'utf8');
  const titles = new Set();
  const introKey = 'Free offshore shift and rotation calendar';
  const descriptionKey = 'Create an offshore schedule with 14/28, 14/21, 2/4 or a custom rotation. Download a PDF or import an ICS file into Apple Calendar on iPhone, Google Calendar or Outlook.';
  const escape = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  for (const language of languages) {
    const html = fs.readFileSync(path.join(__dirname, language === 'nb' ? 'index.html' : language + '/index.html'), 'utf8');
    const url = base + (language === 'nb' ? '' : language + '/');
    assert.match(html, new RegExp(`<html lang="${language}">`));
    assert.ok(html.includes(`<link rel="canonical" href="${url}">`));
    assert.ok(html.includes(`<meta property="og:url" content="${url}">`));
    assert.ok(sitemap.includes(`<loc>${url}</loc>`));
    assert.ok(html.includes(headings[language]));
    assert.ok(html.includes(`<h1 data-i18n-key="${introKey}">${escape(globalThis.SkiftkalenderI18n.translate(language, introKey))}</h1>`));
    assert.ok(html.includes(escape(globalThis.SkiftkalenderI18n.translate(language, descriptionKey))));
    for (const key of ['Today', 'Help', 'More options', 'Create my rotation', 'View calendar', 'Landscape']) {
      const localized = escape(globalThis.SkiftkalenderI18n.translate(language, key));
      assert.ok(html.includes(`data-i18n-key="${key}">${localized}<`), `${language}: ${key}`);
    }
    const title = html.match(/<title>([^<]+)<\/title>/)[1];
    assert.match(title, / \| Borelytics$/);
    titles.add(title);
    assert.match(html, /<meta name="description" content="[^"]+">/);
    assert.ok(html.includes(`<meta property="og:image" content="${base}icons/icon-512.png">`));
    assert.ok(html.includes('<meta property="og:site_name" content="Borelytics">'));
    assert.match(html, /14\/28/);
    assert.match(html, /Apple Calendar|Apple Kalender|Apple Agenda/);
    assert.match(html, /Google Calendar/);
    assert.match(html, /<details class="google-import-guide" id="google-import-guide">[\s\S]*?<ol>[\s\S]*?<\/ol>[\s\S]*?href="https:\/\/calendar\.google\.com\/"[^>]*target="_blank"[^>]*rel="noopener noreferrer"[\s\S]*?<\/details>/);
    assert.match(html, /id="open-help" aria-haspopup="dialog"/);
    assert.match(html, /<dialog id="help-dialog" aria-labelledby="help-title">[\s\S]*?data-close="help-dialog"/);
    assert.match(html, /data-localized-content/);
    assert.ok(html.indexOf('id="calendar"') < html.indexOf('id="export"'));
    assert.ok(html.indexOf('id="export"') < html.indexOf('id="planner"'));
    assert.ok(html.indexOf('class="intro"') < html.indexOf('id="clock-panel"'));
    assert.ok(html.indexOf('id="clock-panel"') < html.indexOf('id="demo-notice"'));
    assert.match(html, /id="hero-setup"/);
    assert.match(html, /id="rotation-nav"/);
    assert.doesNotMatch(html, /id="open-setup"/);
    assert.match(html, /id="export-pdf-section"/);
    assert.match(html, /id="print-calendar-section"/);
    assert.match(html, /id="clock-drag" aria-label="Move clock with pointer or arrow keys"/);
    assert.match(html, new RegExp(`href="${language === 'nb' ? '' : '../'}preferences\\.css\\?v=25"`));
    assert.match(html, new RegExp(`src="${language === 'nb' ? '' : '../'}app\\.js\\?v=16"`));
    assert.match(html, new RegExp(`src="${language === 'nb' ? '' : '../'}local-time\\.js\\?v=11"`));
    for (const alternate of [...languages, 'x-default']) {
      const alternateUrl = base + (alternate === 'nb' || alternate === 'x-default' ? '' : alternate + '/');
      assert.ok(html.includes(`hreflang="${alternate}" href="${alternateUrl}"`));
    }
    const structured = JSON.parse(html.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/)[1]);
    assert.equal(structured.url, url);
    assert.equal(structured.inLanguage, language);
    assert.equal(structured.name, 'Borelytics Rotation Calendar');
    assert.equal(structured.applicationCategory, 'UtilitiesApplication');
    assert.equal(structured.image, base + 'icons/icon-512.png');
  }
  assert.equal(titles.size, languages.length);
});
