'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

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
  for (const language of languages) {
    const html = fs.readFileSync(path.join(__dirname, language === 'nb' ? 'index.html' : language + '/index.html'), 'utf8');
    const url = base + (language === 'nb' ? '' : language + '/');
    assert.match(html, new RegExp(`<html lang="${language}">`));
    assert.ok(html.includes(`<link rel="canonical" href="${url}">`));
    assert.ok(html.includes(`<meta property="og:url" content="${url}">`));
    assert.ok(sitemap.includes(`<loc>${url}</loc>`));
    assert.ok(html.includes(headings[language]));
    assert.match(html, /<h1[^>]*>[^<]+<\/h1>/);
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /<meta name="description" content="[^"]+">/);
    assert.match(html, /14\/28/);
    assert.match(html, /Apple Calendar|Apple Kalender|Apple Agenda/);
    assert.match(html, /Google Calendar/);
    assert.match(html, /<details class="google-import-guide" id="google-import-guide">[\s\S]*?<ol>[\s\S]*?<\/ol>[\s\S]*?href="https:\/\/calendar\.google\.com\/"[^>]*target="_blank"[^>]*rel="noopener noreferrer"[\s\S]*?<\/details>/);
    assert.match(html, /id="open-help" aria-haspopup="dialog"/);
    assert.match(html, /<dialog id="help-dialog" aria-labelledby="help-title">[\s\S]*?data-close="help-dialog"/);
    assert.match(html, /data-localized-content/);
    assert.match(html, new RegExp(`src="${language === 'nb' ? '' : '../'}app\\.js\\?v=10"`));
    assert.match(html, new RegExp(`src="${language === 'nb' ? '' : '../'}local-time\\.js\\?v=10"`));
    for (const alternate of [...languages, 'x-default']) {
      const alternateUrl = base + (alternate === 'nb' || alternate === 'x-default' ? '' : alternate + '/');
      assert.ok(html.includes(`hreflang="${alternate}" href="${alternateUrl}"`));
    }
    const structured = JSON.parse(html.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/)[1]);
    assert.equal(structured.url, url);
    assert.equal(structured.inLanguage, language);
  }
});
