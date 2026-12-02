'use strict';

const fs = require('node:fs');
const path = require('node:path');
require('./i18n.js');

const base = 'https://arkliovas-blip.github.io/rotation-calendar/';
const pages = {
  nb: {
    title: 'Skiftkalender og rotasjonsplan offshore | Borelytics',
    description: 'Lag en gratis skiftkalender for offshore og turnus. Planlegg 14/28, 14/21 eller 2/4, og last ned PDF eller ICS.',
    heading: 'Hva er en skiftkalender?',
    paragraphs: [
      'En skiftkalender viser arbeidsperioder og friperioder i en gjentakende arbeidsrotasjon. Bruk denne rotasjonskalenderen som skiftplan, arbeidsplan eller turnuskalender.',
      'Verktøyet passer for offshorearbeidere, ansatte innen olje og gass, industriarbeidere og andre som jobber turnus. Planlegg en offshore kalender eller arbeid på land, med 14/28, 14/21, 2/4 eller egendefinert rotasjonsplan.'
    ],
    faqTitle: 'Ofte stilte spørsmål',
    faq: [
      ['Hvordan lager jeg en 14/28 skiftkalender?', 'Velg dager, 14-28 og datoen arbeidsperioden begynner. For 2/4 velger du uker.'],
      ['Kan jeg laste ned og skrive ut kalenderen?', 'Ja. Last ned kalenderen som PDF eller bruk den separate utskriftsknappen.'],
      ['Kan jeg bruke skiftkalenderen på iPhone?', 'Ja. Last ned ICS-filen og importer den i Apple Kalender; den kan også importeres i Outlook.'],
      ['Kan jeg legge rotasjonen i Google Calendar?', 'Importer ICS-filen i Google Calendar på nettet. Direkte eksport krever at eieren konfigurerer Google-pålogging og er ikke konfigurert her.'],
      ['Kan jeg bruke kalenderen uten nett?', 'Etter første nettbesøk kan den installerte appen og kalenderen brukes uten nett. Google-eksport krever nett.'],
      ['Hva kan jeg tilpasse?', 'Velg startdato, dag- eller nattskift og egendefinerte arbeids- og friperioder. ICS-eksporten kan dekke opptil fem år.']
    ]
  },
  en: {
    title: 'Offshore Shift & Rotation Calendar | Borelytics',
    description: 'Plan an offshore shift calendar with 14/28, 14/21, 2/4 or custom rotations. Download PDF or ICS for your calendar.',
    heading: 'What is a shift calendar?',
    paragraphs: [
      'A shift calendar shows work and time off in a repeating work rotation. Use this rotation calendar to plan shifts and see your offshore rotation schedule in one place.',
      'It is designed for offshore, oil and gas and industrial workers, and anyone working shifts onshore or at sea. Choose 14/28, 14/21, 2/4 or a custom work rotation calendar.'
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      ['How do I make a 14/28 offshore calendar?', 'Choose days, select 14-28 and enter the first work date. For 2/4, choose weeks.'],
      ['Can I download and print my calendar?', 'Yes. Download a PDF or use the separate Print button.'],
      ['Can I use the shift calendar on iPhone?', 'Yes. Download the ICS file and import it into Apple Calendar; it also works with Outlook.'],
      ['Can I add the rotation to Google Calendar?', 'Import the ICS file into Google Calendar on the web. Direct export requires the site owner to configure Google sign-in and is not configured here.'],
      ['Can I use the calendar offline?', 'After an initial online visit, the calendar and installed app work offline. Google export needs an internet connection.'],
      ['What can I customise?', 'Choose the start date, day or night shifts and custom work and rest periods. ICS export covers up to five years.']
    ]
  },
  lt: {
    title: 'Darbo jūroje ir pamainų kalendorius | Borelytics',
    description: 'Planuokite pamaininį darbo grafiką jūroje ar sausumoje: 14/28, 14/21, 2/4 ir kitos rotacijos. Atsisiųskite PDF ar ICS.',
    heading: 'Kas yra pamainų kalendorius?',
    paragraphs: [
      'Pamainų kalendorius parodo pasikartojančius darbo ir poilsio laikotarpius. Jis padeda planuoti pamaininį darbo grafiką ir darbo rotacijas.',
      'Įrankis skirtas dirbantiems jūroje, naftos ir dujų sektoriuje, pramonėje ir kitiems pamaininiams darbuotojams. Pasirinkite 14/28, 14/21, 2/4 arba susikurkite savo darbo grafiką.'
    ],
    faqTitle: 'Dažniausi klausimai',
    faq: [
      ['Kaip sudaryti 14/28 darbo jūroje grafiką?', 'Pasirinkite dienas, 14-28 ir pirmą darbo dieną. Grafikui 2/4 pasirinkite savaites.'],
      ['Ar galiu atsisiųsti ir išspausdinti grafiką?', 'Taip. Atsisiųskite PDF arba naudokite atskirą spausdinimo mygtuką.'],
      ['Ar kalendorius veikia iPhone telefone?', 'Taip. Atsisiųskite ICS failą ir importuokite į Apple Calendar; failas tinka ir Outlook.'],
      ['Ar galima grafiką pridėti prie Google Calendar?', 'ICS failą galite importuoti į Google Calendar interneto svetainėje. Tiesioginiam eksportui savininkas turi sukonfigūruoti Google prisijungimą; čia jis nesukonfigūruotas.'],
      ['Ar kalendorius veikia be interneto?', 'Pirmą kartą atidarius internetu, kalendorių ir įdiegtą programėlę galima naudoti be ryšio. Google eksportui reikia interneto.'],
      ['Ką galima keisti?', 'Pasirinkite pradžios datą, dienines ar naktines pamainas ir savo darbo bei poilsio laikotarpius. ICS eksportas apima iki penkerių metų.']
    ]
  },
  es: {
    title: 'Calendario de turnos y rotación offshore | Borelytics',
    description: 'Crea tu calendario de turnos offshore con rotaciones 14/28, 14/21, 2/4 o personalizadas. Descarga PDF o ICS.',
    heading: '¿Qué es un calendario de turnos?',
    paragraphs: [
      'Un calendario de turnos muestra los periodos de trabajo y descanso de una rotación repetida. Organiza tu cuadrante de trabajo y consulta los turnos de un vistazo.',
      'Está pensado para trabajadores offshore, del petróleo y gas, de la industria y para quienes trabajan a turnos en tierra. Planifica una rotación 14/28, 14/21, 2/4 o personalizada.'
    ],
    faqTitle: 'Preguntas frecuentes',
    faq: [
      ['¿Cómo creo un calendario offshore 14/28?', 'Elige días, selecciona 14-28 e indica el primer día de trabajo. Para 2/4, elige semanas.'],
      ['¿Puedo descargar e imprimir el calendario?', 'Sí. Descarga el PDF o utiliza el botón de impresión independiente.'],
      ['¿Puedo usarlo en un iPhone?', 'Sí. Descarga el archivo ICS e impórtalo en Apple Calendar; también es compatible con Outlook.'],
      ['¿Puedo añadir la rotación a Google Calendar?', 'Importa el archivo ICS en Google Calendar desde la web. La exportación directa requiere que el propietario configure el inicio de sesión de Google y aquí no está configurada.'],
      ['¿Funciona sin conexión?', 'Tras una primera visita con internet, puedes usar el calendario y la aplicación instalada sin conexión. La exportación a Google necesita internet.'],
      ['¿Qué puedo personalizar?', 'Elige la fecha de inicio, turnos de día o noche y periodos de trabajo y descanso. La exportación ICS abarca hasta cinco años.']
    ]
  },
  pt: {
    title: 'Calendário de turnos e rotação offshore | Borelytics',
    description: 'Planeie o seu calendário de turnos offshore: rotações 14/28, 14/21, 2/4 ou personalizadas. Descarregue PDF ou ICS.',
    heading: 'O que é um calendário de turnos?',
    paragraphs: [
      'Um calendário de turnos mostra os períodos de trabalho e de descanso numa rotação repetida. Ajuda a planear o horário de trabalho e a escala de turnos.',
      'É útil para trabalhadores offshore, do petróleo e gás, da indústria e para quem trabalha por turnos em terra. Planeie rotações 14/28, 14/21, 2/4 ou personalizadas.'
    ],
    faqTitle: 'Perguntas frequentes',
    faq: [
      ['Como criar um calendário offshore 14/28?', 'Escolha dias, selecione 14-28 e indique o primeiro dia de trabalho. Para 2/4, escolha semanas.'],
      ['Posso descarregar e imprimir o calendário?', 'Sim. Descarregue o PDF ou use o botão de impressão separado.'],
      ['Posso usar o calendário no iPhone?', 'Sim. Descarregue o ficheiro ICS e importe-o no Apple Calendar; também é compatível com Outlook.'],
      ['Posso adicionar a rotação ao Google Calendar?', 'Importe o ficheiro ICS no Google Calendar na web. A exportação direta exige que o responsável configure o início de sessão Google e não está configurada aqui.'],
      ['Funciona sem ligação à internet?', 'Depois da primeira visita online, o calendário e a aplicação instalada funcionam sem internet. A exportação para Google precisa de ligação.'],
      ['O que posso personalizar?', 'Escolha a data de início, turnos diurnos ou noturnos e períodos de trabalho e descanso. A exportação ICS abrange até cinco anos.']
    ]
  },
  da: {
    title: 'Skifteholdskalender og offshore vagtplan | Borelytics',
    description: 'Planlæg skiftehold og offshore rotationer: 14/28, 14/21, 2/4 eller dit eget mønster. Hent kalenderen som PDF eller ICS.',
    heading: 'Hvad er en skifteholdskalender?',
    paragraphs: [
      'En skifteholdskalender viser gentagne arbejds- og friperioder. Brug kalenderen til at planlægge din vagtplan og se dine skift på ét sted.',
      'Kalenderen er til offshorearbejdere, olie- og gasbranchen, industrien og andre, der arbejder på skift. Vælg 14/28, 14/21, 2/4 eller en selvvalgt rotation.'
    ],
    faqTitle: 'Ofte stillede spørgsmål',
    faq: [
      ['Hvordan laver jeg en 14/28 offshore kalender?', 'Vælg dage, 14-28 og den første arbejdsdag. Vælg uger til 2/4.'],
      ['Kan jeg hente og udskrive kalenderen?', 'Ja. Hent kalenderen som PDF eller brug den separate udskrivningsknap.'],
      ['Virker kalenderen på iPhone?', 'Ja. Hent ICS-filen og importer den i Apple Kalender; den kan også bruges i Outlook.'],
      ['Kan jeg tilføje rotationen til Google Calendar?', 'Importer ICS-filen i Google Calendar på nettet. Direkte eksport kræver Google-login, som ejeren endnu ikke har konfigureret.'],
      ['Virker kalenderen offline?', 'Efter det første besøg online kan kalenderen og den installerede app bruges offline. Google-eksport kræver internet.'],
      ['Hvad kan jeg tilpasse?', 'Vælg startdato, dag- eller natskift og egne arbejds- og friperioder. ICS-eksport dækker op til fem år.']
    ]
  },
  nl: {
    title: 'Ploegendienstkalender en offshore rooster | Borelytics',
    description: 'Plan je ploegendienst en offshore rooster: 14/28, 14/21, 2/4 of een eigen rotatie. Download de kalender als PDF of ICS.',
    heading: 'Wat is een ploegendienstkalender?',
    paragraphs: [
      'Een ploegendienstkalender toont terugkerende werk- en vrije perioden. Plan je ploegendienst en bekijk je werkrooster op één plek.',
      'De kalender is voor offshorewerkers, medewerkers in de olie- en gasindustrie en andere ploegendienstmedewerkers. Kies 14/28, 14/21, 2/4 of een eigen rooster.'
    ],
    faqTitle: 'Veelgestelde vragen',
    faq: [
      ['Hoe maak ik een offshore rooster van 14/28?', 'Kies dagen, 14-28 en de eerste werkdag. Kies weken voor 2/4.'],
      ['Kan ik de kalender downloaden en afdrukken?', 'Ja. Download de kalender als PDF of gebruik de aparte afdrukknop.'],
      ['Werkt de kalender op een iPhone?', 'Ja. Download het ICS-bestand en importeer het in Apple Agenda; het werkt ook met Outlook.'],
      ['Kan ik mijn rooster aan Google Calendar toevoegen?', 'Importeer het ICS-bestand in Google Calendar op het web. Voor directe export moet de beheerder Google-aanmelding configureren; dat is hier nog niet gebeurd.'],
      ['Werkt de kalender offline?', 'Na het eerste online bezoek werken de kalender en de geïnstalleerde app offline. Google-export vereist internet.'],
      ['Wat kan ik aanpassen?', 'Kies de startdatum, dag- of nachtdiensten en eigen werk- en rustperioden. ICS-export omvat maximaal vijf jaar.']
    ]
  },
  sv: {
    title: 'Skiftkalender och offshore-schema | Borelytics',
    description: 'Planera ditt skiftschema offshore: 14/28, 14/21, 2/4 eller en egen rotation. Ladda ner kalendern som PDF eller ICS.',
    heading: 'Vad är en skiftkalender?',
    paragraphs: [
      'En skiftkalender visar återkommande arbets- och ledighetsperioder. Planera dina skift och se ditt arbetsschema på ett ställe.',
      'Kalendern passar offshorearbetare, anställda inom olja och gas, industrin och andra som arbetar skift. Välj 14/28, 14/21, 2/4 eller en egen rotation.'
    ],
    faqTitle: 'Vanliga frågor',
    faq: [
      ['Hur skapar jag ett offshore-schema med 14/28?', 'Välj dagar, 14-28 och första arbetsdagen. Välj veckor för 2/4.'],
      ['Kan jag ladda ner och skriva ut kalendern?', 'Ja. Ladda ner kalendern som PDF eller använd den separata utskriftsknappen.'],
      ['Fungerar kalendern på iPhone?', 'Ja. Ladda ner ICS-filen och importera den till Apple Kalender; den fungerar även med Outlook.'],
      ['Kan jag lägga till rotationen i Google Calendar?', 'Importera ICS-filen i Google Calendar på webben. Direkt export kräver Google-inloggning som webbplatsens ägare ännu inte har konfigurerat.'],
      ['Fungerar kalendern offline?', 'Efter första besöket online fungerar kalendern och den installerade appen offline. Google-export kräver internet.'],
      ['Vad kan jag anpassa?', 'Välj startdatum, dag- eller nattskift och egna arbets- och ledighetsperioder. ICS-export omfattar upp till fem år.']
    ]
  }
};

const languages = Object.keys(pages);
const url = language => base + (language === 'nb' ? '' : language + '/');
const escape = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const alternate = [...languages, 'x-default'].map(language =>
  `  <link rel="alternate" hreflang="${language}" href="${url(language === 'x-default' ? 'nb' : language)}">`
).join('\n');

function replaceRequired(source, pattern, replacement) {
  if (!pattern.test(source)) throw new Error('Missing template section: ' + pattern);
  return source.replace(pattern, () => replacement);
}

function render(template, language) {
  const page = pages[language];
  const prefix = language === 'nb' ? '' : '../';
  let html = template.replace(/^\s*<link rel="alternate" hreflang="[^"]+" href="[^"]+">\r?\n/gm, '');
  html = replaceRequired(html, /<html lang="[^"]+">/, `<html lang="${language}">`);
  html = replaceRequired(html, /<title>[^<]*<\/title>/, `<title>${escape(page.title)}</title>`);
  html = replaceRequired(html, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${escape(page.description)}">`);
  html = replaceRequired(html, /  <link rel="canonical" href="[^"]+">/, `  <link rel="canonical" href="${url(language)}">\n${alternate}`);
  for (const [property, value] of Object.entries({ 'og:title': page.title, 'og:description': page.description, 'og:url': url(language) })) {
    html = replaceRequired(html, new RegExp(`<meta property="${property}" content="[^"]*">`), `<meta property="${property}" content="${escape(value)}">`);
  }
  for (const [name, value] of Object.entries({ 'twitter:title': page.title, 'twitter:description': page.description })) {
    html = replaceRequired(html, new RegExp(`<meta name="${name}" content="[^"]*">`), `<meta name="${name}" content="${escape(value)}">`);
  }
  const structured = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Borelytics Rotation Calendar', description: page.description, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web', url: url(language), inLanguage: language, image: base + 'icons/icon-512.png', offers: { '@type': 'Offer', price: '0', priceCurrency: 'NOK' } };
  html = replaceRequired(html, /<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">\n  ${JSON.stringify(structured).replace(/</g, '\\u003c')}\n  </script>`);
  html = html.replace(/(<(h1|p|button|span|a|option)\b[^>]*\bdata-i18n-key="([^"]+)"[^>]*>)[^<]*(<\/\2>)/g,
    (_, start, tag, key, end) => start + escape(globalThis.SkiftkalenderI18n.translate(language, key.replace(/&amp;/g, '&'))) + end);
  if (!html.includes('<option value="da">')) html = replaceRequired(html, /<option value="pt">Português<\/option>/, '<option value="pt">Português</option><option value="da">Dansk</option><option value="nl">Nederlands</option><option value="sv">Svenska</option>');
  html = html.replace(/(<option value="(?:en|nb|lt|es|pt|da|nl|sv)") selected/g, '$1');
  html = html.replace(`<option value="${language}">`, `<option value="${language}" selected>`);
  const links = languages.map(code => `<a href="${prefix}${code === 'nb' ? './' : code + '/'}" hreflang="${code}">${{ nb: 'Norsk', en: 'English', lt: 'Lietuvių', es: 'Español', pt: 'Português', da: 'Dansk', nl: 'Nederlands', sv: 'Svenska' }[code]}</a>`).join(' · ');
  const section = `      <section class="card settings-card seo-section" aria-labelledby="about-calendar-title" data-localized-content>
        <h2 id="about-calendar-title">${escape(page.heading)}</h2>
        ${page.paragraphs.map(p => `<p>${escape(p)}</p>`).join('\n        ')}
        <h2>${escape(page.faqTitle)}</h2>
        ${page.faq.map(([q, a]) => `<h3>${escape(q)}</h3>\n        <p>${escape(a)}</p>`).join('\n        ')}
        <nav aria-label="Languages">${links}</nav>
      </section>`;
  html = replaceRequired(html, /      <section class="card settings-card seo-section"[\s\S]*?<\/section>/, section);
  if (prefix) {
    html = html.replace(/(href|src)="(manifest\.webmanifest|icons\/[^"]+|borelytics-mark\.svg|(?:styles|theme|preferences|palettes|print|pdf)\.css|(?:engine|i18n|calendar-export|local-time|google-config|app|pwa)\.js|vendor\/[^"]+|LICENSE)(\?[^"]*)?"/g, `$1="${prefix}$2$3"`);
  }
  return html;
}

const template = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
for (const language of languages) {
  const output = language === 'nb' ? 'index.html' : path.join(language, 'index.html');
  fs.mkdirSync(path.dirname(path.join(__dirname, output)), { recursive: true });
  fs.writeFileSync(path.join(__dirname, output), render(template, language));
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${languages.map(language => `  <url><loc>${url(language)}</loc></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), sitemap);
