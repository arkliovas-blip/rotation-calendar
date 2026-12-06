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
    if (language === 'en') {
      assert.equal(title, 'Offshore Rotation Calendar | Free Shift &amp; Turnus Planner');
    } else {
      assert.match(title, / \| Borelytics$/);
    }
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

test('the Norwegian and English homepages include expanded SEO content and FAQ structured data', () => {
  for (const language of ['nb', 'en']) {
    const html = fs.readFileSync(path.join(__dirname, language === 'nb' ? 'index.html' : language + '/index.html'), 'utf8');
    const start = html.indexOf('class="card settings-card seo-section"');
    const end = html.indexOf('</section>', start);
    const text = html.slice(start, end).replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ');
    const words = text.split(/\s+/).filter(Boolean);
    assert.ok(words.length >= 500, `${language}: expected at least 500 words, found ${words.length}`);
    const scripts = [...html.matchAll(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/g)].map(m => JSON.parse(m[1]));
    assert.ok(scripts.some(s => s['@type'] === 'SoftwareApplication'));
    const faqPage = scripts.find(s => s['@type'] === 'FAQPage');
    assert.ok(faqPage, `${language}: missing FAQPage structured data`);
    assert.equal(scripts.filter(s => s['@type'] === 'FAQPage').length, 1, `${language}: duplicate FAQPage structured data`);
    assert.ok(faqPage.mainEntity.length >= 5);
    for (const question of faqPage.mainEntity) {
      assert.equal(question['@type'], 'Question');
      assert.equal(question.acceptedAnswer['@type'], 'Answer');
      assert.ok(question.acceptedAnswer.text.length > 0);
    }
  }
  const enFaq = JSON.parse(fs.readFileSync(path.join(__dirname, 'en/index.html'), 'utf8').match(/<script type="application\/ld\+json">\s*(\{"@context":"https:\/\/schema\.org","@type":"FAQPage"[\s\S]*?)\s*<\/script>/)[1]);
  const enQuestions = enFaq.mainEntity.map(q => q.name);
  for (const required of ['What is an offshore rotation calendar?', 'How does a turnusplan work?', 'Can I export to Google Calendar?', 'Can I export to iPhone Calendar?', 'Can I save my rotation as PDF?']) {
    assert.ok(enQuestions.includes(required), `Missing required FAQ question: ${required}`);
  }
  const nbHtml = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  assert.match(nbHtml, /turnusplan/i);
  assert.match(nbHtml, /turnusplanlegger/i);
  assert.match(nbHtml, /skiftplan/i);
  assert.match(nbHtml, /skiftkalender/i);
  assert.match(nbHtml, /rotasjonsplan/i);
  assert.match(nbHtml, /offshore rotasjon/i);
  const enHtml = fs.readFileSync(path.join(__dirname, 'en/index.html'), 'utf8');
  assert.match(enHtml, /<title>Offshore Rotation Calendar \| Free Shift &amp; Turnus Planner<\/title>/);
  assert.match(enHtml, /<meta name="description" content="Free Offshore Rotation Calendar\. Create turnusplan, skiftplan and offshore rotation schedules\. Export to PDF, Google Calendar and iPhone Calendar\.">/);
  assert.match(enHtml, /offshore rotation calendar/i);
  assert.match(enHtml, /offshore rotation planner/i);
  assert.match(enHtml, /shift calendar/i);
  assert.match(enHtml, /offshore shift planner/i);
  assert.match(enHtml, /crew rotation calendar/i);
  assert.match(enHtml, /work rotation schedule/i);
});

test('new SEO landing pages have unique long-form content, FAQ schema and internal links', () => {
  const base = 'https://arkliovas-blip.github.io/rotation-calendar/';
  const sitemap = fs.readFileSync(path.join(__dirname, 'sitemap.xml'), 'utf8');
  const pages = [
    { slug: 'turnusplanlegger', lang: 'nb', h1: 'Turnusplanlegger for offshore og skiftarbeid' },
    { slug: 'skiftkalender', lang: 'nb', h1: 'Skiftkalender for offshore og turnusarbeid' },
    { slug: 'rotasjonsplan', lang: 'nb', h1: 'Rotasjonsplan for offshore arbeid' },
    { slug: 'offshore-rotation-calendar', lang: 'en', h1: 'Offshore Rotation Calendar &amp; Shift Planner' }
  ];
  for (const { slug, lang, h1 } of pages) {
    const url = base + slug + '/';
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), `sitemap missing ${slug}`);
    const html = fs.readFileSync(path.join(__dirname, slug, 'index.html'), 'utf8');
    assert.match(html, new RegExp(`<html lang="${lang}">`));
    assert.ok(html.includes(`<link rel="canonical" href="${url}">`));
    assert.ok(html.includes(`<meta property="og:url" content="${url}">`));
    assert.ok(html.includes(`<meta property="og:site_name" content="Borelytics">`));
    assert.match(html, /<title>[^<]+ \| Borelytics<\/title>/);
    assert.match(html, /<meta name="description" content="[^"]{50,}">/);
    assert.ok(html.includes(`<h1>${h1}</h1>`), `${slug}: missing expected H1`);
    assert.equal((html.match(/<h1>/g) || []).length, 1, `${slug}: expected exactly one H1`);
    assert.ok((html.match(/<h2>/g) || []).length >= 4, `${slug}: expected at least four H2 sections`);
    const mainStart = html.indexOf('<main');
    const mainEnd = html.indexOf('</main>');
    const text = html.slice(mainStart, mainEnd).replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ');
    const words = text.split(/\s+/).filter(Boolean);
    assert.ok(words.length >= 600, `${slug}: expected at least 600 words, found ${words.length}`);
    const links = [...html.matchAll(/href="(\.\.\/[^"]*)"/g)].map(m => m[1]);
    assert.ok(links.includes('../') || links.includes('../en/'), `${slug}: missing internal link back to the main calendar`);
    const scripts = [...html.matchAll(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/g)].map(m => JSON.parse(m[1]));
    assert.ok(scripts.some(s => s['@type'] === 'WebPage'));
    const faqPage = scripts.find(s => s['@type'] === 'FAQPage');
    assert.ok(faqPage, `${slug}: missing FAQPage structured data`);
    assert.ok(faqPage.mainEntity.length >= 3);
  }
});

test('every page in seo-keywords.json is generated with rich content, schema, CTA and sitemap entry', () => {
  const base = 'https://arkliovas-blip.github.io/rotation-calendar/';
  const config = JSON.parse(fs.readFileSync(path.join(__dirname, 'seo-keywords.json'), 'utf8'));
  const sitemap = fs.readFileSync(path.join(__dirname, 'sitemap.xml'), 'utf8');
  for (const slug of ['turnusplan', 'skiftplan', 'offshore-turnus']) {
    const loc = `${base}${slug}/`;
    assert.ok(sitemap.includes(`<loc>${loc}</loc>`), `sitemap missing ${loc}`);
  }
  const required = ['turnusplan', 'turnusplanlegger', 'skiftplan', 'skiftkalender', 'rotasjonsplan', 'offshore-turnus',
    'offshore-rotation', '2-4-rotasjon', '14-21-rotasjon', 'nordsjoen-turnus', 'crew-rotation', 'shift-planner',
    'rotation-calendar', 'offshore-calendar', 'offshore-work-schedule', 'work-rotation', 'offshore-shift-plan',
    'free-shift-calendar', 'digital-turnusplan', 'online-turnusplan'];
  const slugs = config.map(page => page.slug);
  assert.ok(config.length >= 20);
  for (const slug of required) assert.ok(slugs.includes(slug), `seo-keywords.json missing ${slug}`);
  const sitemapLocs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.equal(new Set(sitemapLocs).size, sitemapLocs.length, 'sitemap has duplicate URLs');
  const titles = new Set();
  const descriptions = new Set();
  for (const page of config) {
    const pageUrl = base + page.slug + '/';
    const home = page.lang === 'nb' ? '../' : '../en/';
    assert.ok(sitemapLocs.includes(pageUrl), `sitemap missing ${page.slug}`);
    const html = fs.readFileSync(path.join(__dirname, page.slug, 'index.html'), 'utf8');
    const title = html.match(/<title>([^<]+)<\/title>/)[1];
    const description = html.match(/<meta name="description" content="([^"]+)">/)[1];
    titles.add(title);
    descriptions.add(description);
    assert.match(title, / \| Borelytics$/);
    assert.ok(html.includes(`<link rel="canonical" href="${pageUrl}">`), `${page.slug}: canonical`);
    assert.equal((html.match(/<h1>/g) || []).length, 1, `${page.slug}: one H1`);
    const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
    const words = main.replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').split(/\s+/).filter(Boolean).length;
    assert.ok(words >= 600 && words <= 1000, `${page.slug}: expected 600-1000 words, found ${words}`);
    const h2Count = (main.match(/<h2>/g) || []).length;
    assert.ok(h2Count >= 6 && h2Count <= 8, `${page.slug}: expected 4-6 content H2s plus FAQ and related, found ${h2Count}`);
    assert.match(main, new RegExp(`<div class="seo-callout">[\\s\\S]*?<a class="seo-cta" href="${home.replace(/[./]/g, '\\$&')}">`), `${page.slug}: CTA to main calendar`);
    for (const [, href] of main.matchAll(/href="\.\.\/([^"]*)"/g)) {
      const target = path.join(__dirname, href, 'index.html');
      assert.ok(fs.existsSync(target), `${page.slug}: broken internal link ../${href}`);
    }
    assert.ok(page.related.every(slug => main.includes(`href="../${slug}/"`)), `${page.slug}: missing related links`);
    const scripts = [...html.matchAll(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/g)].map(m => JSON.parse(m[1]));
    const faqPage = scripts.find(s => s['@type'] === 'FAQPage');
    assert.ok(faqPage, `${page.slug}: FAQPage schema`);
    assert.deepEqual(faqPage.mainEntity.map(q => q.name), page.faq.map(([q]) => q), `${page.slug}: FAQ schema matches content`);
    const breadcrumb = scripts.find(s => s['@type'] === 'BreadcrumbList');
    assert.ok(breadcrumb, `${page.slug}: BreadcrumbList schema`);
    assert.deepEqual(breadcrumb.itemListElement.map(item => [item.position, item.item]), [[1, base + home.slice(3)], [2, pageUrl]]);
  }
  assert.equal(titles.size, config.length, 'SEO titles must be unique');
  assert.equal(descriptions.size, config.length, 'SEO descriptions must be unique');
});
