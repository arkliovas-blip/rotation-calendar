'use strict';

const fs = require('node:fs');
const path = require('node:path');
require('./i18n.js');

const base = 'https://arkliovas-blip.github.io/rotation-calendar/';
const pages = {
  nb: {
    title: 'Turnusplanlegger og skiftkalender for offshore rotasjon | Borelytics',
    description: 'Gratis turnusplan og rotasjonsplan for offshore og skift. Lag din skiftplan med 14/28, 2/4 eller egendefinert turnus, og eksporter til PDF, Google Calendar og iPhone.',
    heading: 'Hva er en skiftkalender?',
    paragraphs: [
      'En skiftkalender viser arbeidsperioder og friperioder i en gjentakende arbeidsrotasjon. Bruk denne rotasjonskalenderen som skiftplan, arbeidsplan eller turnuskalender. Når datoene er satt opp én gang, følger resten av syklusen automatisk - uke etter uke, år etter år.',
      'Verktøyet passer for offshorearbeidere, ansatte innen olje og gass, industriarbeidere og andre som jobber turnus. Planlegg en offshore kalender eller arbeid på land, med 14/28, 14/21, 2/4 eller egendefinert rotasjonsplan, og last ned kalenderen som PDF eller ICS-fil til mobilen.'
    ],
    extraSections: [
      {
        h2: 'Hva er en turnusplanlegger?',
        paragraphs: [
          'En turnusplanlegger er et verktøy som gjør om et gjentakende arbeidsmønster til en ferdig kalender med faktiske datoer. I stedet for å telle dager manuelt, legger du inn turnusen én gang - for eksempel fjorten dager på jobb og tjueåtte dager fri - og turnusplanleggeren regner automatisk ut hver fremtidige arbeidsperiode og friperiode, så langt frem i tid som trengs.',
          'Dette er nyttig for offshore rotasjon på installasjoner og fartøy der mønsteret gjentar seg uendret i måneder eller år. Fordi kalenderen er laget fra én startdato og ett mønster, holder den seg nøyaktig flere år frem i tid, noe som gjør det enklere å planlegge ferie, reise, kurs eller familiehendelser rundt en kjent skiftplan.'
        ]
      },
      {
        h2: 'Hva er en rotasjonsplan?',
        paragraphs: [
          'En rotasjonsplan beskriver hvor lenge man jobber og hvor lenge man har fri i en fast syklus. Offshore rotasjon er den vanligste formen, men samme prinsipp brukes også innen industri, helsevesen og andre turnusbaserte yrker på land.',
          'Ved å sette opp rotasjonsplanen i kalenderen får man en fullstendig oversikt over hele arbeidsåret med én gang, i stedet for å planlegge måned for måned.'
        ]
      },
      {
        h2: 'Vanlige offshore rotasjoner',
        paragraphs: ['Offshore rotasjon varierer mellom selskap, kontrakt og stilling, men noen mønstre går igjen:'],
        list: [
          ['2/3', 'to uker på jobb og tre uker fri, eller to dager på og tre fri i kortere sykluser, brukt der en noe kortere arbeidsperiode balanseres med en lengre friperiode.'],
          ['2/4', 'to uker på jobb etterfulgt av fire uker fri, en av de vanligste offshore rotasjonene, med lang friperiode mellom hver tur.'],
          ['3/3', 'tre uker på jobb og tre uker fri, en jevn fordeling som ofte velges der forutsigbar overlevering mellom skift er viktig.'],
          ['14/28', 'fjorten dager på jobb og tjueåtte dager fri, en lang rotasjon som er vanlig på installasjoner med lang reisevei, og som gir en hel måned fri etter hver arbeidsperiode.']
        ],
        after: ['Uansett hvilket mønster kontrakten følger, settes det opp én gang i kalenderen - velg dager eller uker, lengden på hver periode og startdato - så genereres alle fremtidige perioder automatisk, inkludert skuddår og eksport flere år frem i tid.']
      },
      {
        h2: 'Slik planlegger arbeidere skiftene sine',
        paragraphs: [
          'Planlegging rundt en skiftplan starter med én kjent dato: første arbeidsdag, eller dagen en pågående tur startet. Fra dette ankerpunktet regner kalenderen ut alle tidligere og fremtidige arbeids- og friperioder basert på det valgte mønsteret, slik at det alltid er klart om en gitt dag er en arbeidsdag, reisedag eller fridag.',
          'Når turnusen er satt opp, kan man bytte mellom måneds-, to-måneders-, seks-måneders- og årsvisning, legge til personlige hendelser eller unntak for bytter og kurs, og eksportere hele planen - eller opptil fem år av den - som PDF for utskrift, eller som ICS-fil til Apple Kalender, Google Calendar eller Outlook.'
        ]
      }
    ],
    faqTitle: 'Ofte stilte spørsmål',
    faq: [
      ['Hva er en offshore rotasjonskalender?', 'En offshore rotasjonskalender er en kalender bygget rundt en gjentakende arbeidsrotasjon, for eksempel 14/28 eller 2/4. Legg inn mønsteret og startdatoen én gang, så viser kalenderen hver arbeidsperiode, reisedag og friperiode automatisk, så mange år frem som trengs.'],
      ['Hvordan fungerer en turnusplan?', 'En turnusplan fungerer på samme måte som denne skiftkalenderen: velg et gjentakende mønster og en startdato, så genererer planen alle fremtidige arbeids- og friperioder ut fra dette ene ankerpunktet.'],
      ['Kan jeg eksportere til Google Calendar?', 'Ja. Last ned ICS-filen og importer den i Google Calendar på nettet. Direkte eksport med ett klikk blir tilgjengelig når eieren av siden konfigurerer Google-pålogging; som standard bruker siden ICS-import.'],
      ['Kan jeg eksportere til iPhone-kalenderen?', 'Ja. Last ned ICS-filen og åpne den på iPhone, eller importer den i Apple Kalender; samme fil fungerer også med Outlook.'],
      ['Kan jeg lagre turnusen som PDF?', 'Ja. Bruk Last ned PDF-knappen for å lagre en kalender på én side, eller bruk den separate utskriftsknappen for å skrive den ut direkte.'],
      ['Kan jeg bruke kalenderen uten nett?', 'Etter første nettbesøk kan den installerte appen og kalenderen brukes uten nett. Google-eksport krever nett.'],
      ['Hva kan jeg tilpasse?', 'Velg startdato, dag- eller nattskift og egendefinerte arbeids- og friperioder. ICS-eksporten kan dekke opptil fem år.']
    ],
    relatedTitle: 'Flere ressurser',
    relatedLinks: [
      ['turnusplanlegger/', 'Turnusplanlegger'],
      ['skiftkalender/', 'Skiftkalender'],
      ['rotasjonsplan/', 'Rotasjonsplan']
    ]
  },
  en: {
    title: 'Offshore Rotation Calendar | Free Shift & Turnus Planner',
    description: 'Free Offshore Rotation Calendar. Create turnusplan, skiftplan and offshore rotation schedules. Export to PDF, Google Calendar and iPhone Calendar.',
    heading: 'What is a shift calendar?',
    paragraphs: [
      'A shift calendar shows work and time off in a repeating work rotation. Use this rotation calendar to plan shifts and see your offshore rotation schedule in one place. Most offshore platforms, vessels and onshore rotation sites repeat the same pattern every cycle, so once the dates are set the rest of the year follows automatically.',
      'It is designed for offshore, oil and gas and industrial workers, and anyone working shifts onshore or at sea. Choose 14/28, 14/21, 2/4 or a custom work rotation calendar, then download a PDF, print it, or export it as an ICS file for your phone\u2019s calendar app.'
    ],
    extraSections: [
      {
        h2: 'What is an offshore rotation calendar?',
        paragraphs: [
          'An offshore rotation calendar, sometimes called an offshore rotation planner or offshore shift planner, turns a repeating work pattern into a real calendar with real dates. Instead of counting days by hand, you enter the rotation once \u2014 for example fourteen days on and twenty-eight days off \u2014 and every future work period and home period is generated automatically, for as many years ahead as needed.',
          'This approach works well as a crew rotation calendar for installations, vessels and projects where a swing, back-to-back or week-on week-off pattern repeats for months or years without changing. Because the calendar is generated from one start date and one pattern, it stays accurate even several years into the future, which makes it easier to plan holidays, travel, training or family events around a known work rotation schedule.'
        ]
      },
      {
        h2: 'Common offshore rotation patterns',
        paragraphs: ['Offshore and shift work rotations vary by region, company and role, but a small number of patterns are used most often:'],
        list: [
          ['2/3', 'two weeks on duty followed by three weeks off, or two days on and three off for shorter cycles, used where a slightly shorter work block is balanced by a longer rest block.'],
          ['2/4', 'two weeks on duty followed by four weeks off, one of the most common offshore rotations, giving an extended rest period between work hitches.'],
          ['3/3', 'three weeks on duty and three weeks off, an even split often chosen where predictable handovers between crews matter.'],
          ['14/28', 'fourteen days on duty and twenty-eight days off, a long-cycle offshore rotation common on installations with long transit times, giving a full month of rest after each work period.']
        ],
        after: ['Whichever pattern a contract uses, it only needs to be set up once in the rotation calendar \u2014 choose days or weeks, the length of each block and the start date \u2014 and every future period is generated automatically, including leap years and exports covering several years.']
      },
      {
        h2: 'How workers can plan their shifts',
        paragraphs: [
          'Planning around a work rotation schedule starts with one known date: the first day of work, or the day a current hitch began. From that single anchor date, the calendar works out every past and future work and rest period using the chosen pattern, so it is always clear whether a given day is a work day, a travel day or a day at home.',
          'Once the rotation is set up, workers can switch between month, two-month, six-month and full-year views, add personal events or exceptions for swaps and training, and export the whole plan \u2014 or up to five years of it \u2014 as a PDF for printing, or as an ICS file to import into Apple Calendar, Google Calendar or Outlook.'
        ]
      }
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      ['What is an offshore rotation calendar?', 'An offshore rotation calendar is a calendar built around a repeating work rotation, such as 14/28 or 2/4. Enter the pattern and a start date once, and it shows every work period, travel day and home period automatically, for as many years as needed.'],
      ['How does a turnusplan work?', 'Turnusplan is the Norwegian word for a shift or rotation plan. It works the same way as this offshore rotation calendar: choose a repeating pattern and a start date, and the plan generates every future work and rest period from that single anchor date.'],
      ['Can I export to Google Calendar?', 'Yes. Download the ICS file and import it into Google Calendar on the web. A direct one-click export becomes available once the site owner configures Google sign-in; by default this site uses the ICS import method.'],
      ['Can I export to iPhone Calendar?', 'Yes. Download the ICS file and open it on an iPhone, or import it into Apple Calendar; the same file also works with Outlook.'],
      ['Can I save my rotation as PDF?', 'Yes. Use the Download PDF button to save a one-page calendar, or use the separate Print button to print it directly.'],
      ['Can I use the calendar offline?', 'After an initial online visit, the calendar and installed app work offline. Google export needs an internet connection.'],
      ['What can I customise?', 'Choose the start date, day or night shifts and custom work and rest periods. ICS export covers up to five years.']
    ],
    relatedTitle: 'More guides',
    relatedLinks: [
      ['offshore-rotation-calendar/', 'Offshore rotation calendar guide']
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
  const faqStructured = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: page.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  html = replaceRequired(html, /<script type="application\/ld\+json">[\s\S]*?<\/script>(?:\s*<script type="application\/ld\+json">[\s\S]*?<\/script>)*/, `<script type="application/ld+json">\n  ${JSON.stringify(structured).replace(/</g, '\\u003c')}\n  </script>\n  <script type="application/ld+json">\n  ${JSON.stringify(faqStructured).replace(/</g, '\\u003c')}\n  </script>`);
  html = html.replace(/(<(h1|p|button|span|a|option)\b[^>]*\bdata-i18n-key="([^"]+)"[^>]*>)[^<]*(<\/\2>)/g,
    (_, start, tag, key, end) => start + escape(globalThis.SkiftkalenderI18n.translate(language, key.replace(/&amp;/g, '&'))) + end);
  if (!html.includes('<option value="da">')) html = replaceRequired(html, /<option value="pt">Português<\/option>/, '<option value="pt">Português</option><option value="da">Dansk</option><option value="nl">Nederlands</option><option value="sv">Svenska</option>');
  html = html.replace(/(<option value="(?:en|nb|lt|es|pt|da|nl|sv)") selected/g, '$1');
  html = html.replace(`<option value="${language}">`, `<option value="${language}" selected>`);
  const links = languages.map(code => `<a href="${prefix}${code === 'nb' ? './' : code + '/'}" hreflang="${code}">${{ nb: 'Norsk', en: 'English', lt: 'Lietuvių', es: 'Español', pt: 'Português', da: 'Dansk', nl: 'Nederlands', sv: 'Svenska' }[code]}</a>`).join(' · ');
  const extraSections = (page.extraSections || []).map(sec => {
    const lead = (sec.paragraphs || []).map(p => `<p>${escape(p)}</p>`).join('\n        ');
    const list = sec.list ? `<ul>${sec.list.map(([term, desc]) => `<li><strong>${escape(term)}</strong> \u2013 ${escape(desc)}</li>`).join('')}</ul>` : '';
    const after = (sec.after || []).map(p => `<p>${escape(p)}</p>`).join('\n        ');
    return [`<h2>${escape(sec.h2)}</h2>`, lead, list, after].filter(Boolean).join('\n        ');
  }).join('\n        ');
  const related = page.relatedLinks ? `<h2>${escape(page.relatedTitle)}</h2>\n        <ul>${page.relatedLinks.map(([href, label]) => `<li><a href="${prefix}${href}">${escape(label)}</a></li>`).join('')}</ul>` : '';
  const section = [
    `      <section class="card settings-card seo-section" aria-labelledby="about-calendar-title" data-localized-content>`,
    `        <h2 id="about-calendar-title">${escape(page.heading)}</h2>`,
    ...page.paragraphs.map(p => `        <p>${escape(p)}</p>`),
    extraSections ? `        ${extraSections}` : '',
    `        <h2>${escape(page.faqTitle)}</h2>`,
    ...page.faq.map(([q, a]) => `        <h3>${escape(q)}</h3>\n        <p>${escape(a)}</p>`),
    related ? `        ${related}` : '',
    `        <nav aria-label="Languages">${links}</nav>`,
    `      </section>`
  ].filter(Boolean).join('\n');
  html = replaceRequired(html, /      <section class="card settings-card seo-section"[\s\S]*?<\/section>/, section);
  if (prefix) {
    html = html.replace(/(href|src)="(manifest\.webmanifest|icons\/[^"]+|borelytics-mark\.svg|offshore-[a-z-]+\.(?:png|jpg)|(?:styles|theme|preferences|palettes|print|pdf)\.css|(?:engine|i18n|calendar-export|local-time|google-config|app|pwa)\.js|vendor\/[^"]+|LICENSE)(\?[^"]*)?"/g, `$1="${prefix}$2$3"`);
  }
  return html;
}

const SEO_MIN_PAGES = 20;
const SEO_MIN_WORDS = 600;
const SEO_MAX_WORDS = 1000;
const seoText = {
  nb: {
    home: './', homeLabel: 'Skiftkalender', headerCta: 'Lag min turnus',
    ctaTitle: 'Lag din egen turnusplan gratis',
    ctaText: 'Åpne kalenderen, legg inn mønster og startdato, og se hele arbeidsåret på under ett minutt. Ingen konto og ingen installasjon.',
    ctaButton: 'Åpne turnuskalenderen',
    faqTitle: 'Ofte stilte spørsmål', relatedTitle: 'Flere ressurser',
    homeLink: 'Gå til skiftkalenderen', otherLanguage: 'engelsk', footer: 'Turnusplanlegger og skiftkalender'
  },
  en: {
    home: 'en/', homeLabel: 'Rotation Calendar', headerCta: 'Create my rotation',
    ctaTitle: 'Build your rotation for free',
    ctaText: 'Open the calendar, enter your pattern and start date, and see the whole working year in under a minute. No account or installation needed.',
    ctaButton: 'Open the rotation calendar',
    faqTitle: 'Frequently asked questions', relatedTitle: 'More resources',
    homeLink: 'Open the rotation calendar', otherLanguage: 'Norwegian', footer: 'Offshore rotation calendar'
  }
};
const seoUrl = slug => base + slug + '/';
const jsonLd = value => `<script type="application/ld+json">\n${JSON.stringify(value).replace(/</g, '\\u003c')}\n</script>`;
const countWords = html => html.replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').split(/\s+/).filter(Boolean).length;

function generateSitemap(languagePages, seoPages) {
  const urls = new Set();
  for (const language of languagePages) urls.add(url(language));
  for (const page of seoPages) {
    const indexFile = path.join(__dirname, page.slug, 'index.html');
    if (!fs.existsSync(indexFile)) {
      throw new Error(`Cannot add sitemap entry without generated page: ${page.slug}`);
    }
    urls.add(seoUrl(page.slug));
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...urls].map(loc => `  <url><loc>${loc}</loc></url>`).join('\n')}
</urlset>
`;
}

function loadSeoPages() {
  const config = JSON.parse(fs.readFileSync(path.join(__dirname, 'seo-keywords.json'), 'utf8'));
  const fail = message => { throw new Error('seo-keywords.json: ' + message); };
  if (!Array.isArray(config) || config.length < SEO_MIN_PAGES) fail(`expected at least ${SEO_MIN_PAGES} pages`);
  const slugs = new Set(config.map(page => page.slug));
  const seen = { slug: new Set(), title: new Set(), description: new Set() };
  for (const page of config) {
    for (const field of ['slug', 'lang', 'keyword', 'title', 'description', 'h1', 'lede']) {
      if (typeof page[field] !== 'string' || !page[field].trim()) fail(`${page.slug || '?'} is missing "${field}"`);
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(page.slug) || languages.includes(page.slug)) fail(`invalid slug "${page.slug}"`);
    if (!seoText[page.lang]) fail(`${page.slug} has unsupported lang "${page.lang}"`);
    for (const field of ['slug', 'title', 'description']) {
      if (seen[field].has(page[field])) fail(`duplicate ${field} "${page[field]}"`);
      seen[field].add(page[field]);
    }
    if (page.description.length < 70 || page.description.length > 200) fail(`${page.slug} description must be 70-200 characters`);
    if (!Array.isArray(page.sections) || page.sections.length < 4 || page.sections.length > 6) fail(`${page.slug} needs 4-6 sections`);
    for (const section of page.sections) {
      if (typeof section.h2 !== 'string' || !Array.isArray(section.paragraphs) || !section.paragraphs.length) fail(`${page.slug} has an incomplete section`);
    }
    if (!Array.isArray(page.faq) || page.faq.length < 3 || page.faq.some(item => !Array.isArray(item) || item.length !== 2)) fail(`${page.slug} needs at least 3 FAQ [question, answer] pairs`);
    if (!Array.isArray(page.related) || page.related.length < 3) fail(`${page.slug} needs at least 3 related links`);
    for (const target of page.related) {
      if (target === page.slug || !slugs.has(target)) fail(`${page.slug} has invalid related link "${target}"`);
    }
  }
  return config;
}

function renderSeoPage(page) {
  const text = seoText[page.lang];
  const bySlug = slug => seoPages.find(candidate => candidate.slug === slug);
  const pageUrl = seoUrl(page.slug);
  const homeUrl = base + (text.home === './' ? '' : text.home);
  const homeHref = '../' + (text.home === './' ? '' : text.home);
  const fullTitle = `${page.title} | Borelytics`;

  // Generate hreflang tags for all language variants of this page
  const pageHreflang = (() => {
    const tags = [];
    // Self-reference for current language
    tags.push(`  <link rel="alternate" hreflang="${page.lang}" href="${pageUrl}">`);
    // Add links to related pages in other languages
    if (Array.isArray(page.related)) {
      for (const relatedSlug of page.related) {
        const relatedPage = bySlug(relatedSlug);
        if (relatedPage && relatedPage.lang !== page.lang) {
          // Related page exists in another language, link to it
          tags.push(`  <link rel="alternate" hreflang="${relatedPage.lang}" href="${seoUrl(relatedSlug)}">`);
        }
      }
    }
    // Add x-default hreflang pointing to Norwegian default
    if (page.lang === 'nb') {
      tags.push(`  <link rel="alternate" hreflang="x-default" href="${pageUrl}">`);
    }
    return tags.length > 0 ? tags.join('\n') : '';
  })();
  const sections = page.sections.map(section => [
    `  <h2>${escape(section.h2)}</h2>`,
    ...section.paragraphs.map(p => `  <p>${escape(p)}</p>`),
    section.list ? `  <ul>\n${section.list.map(([term, desc]) => `    <li><strong>${escape(term)}</strong> &ndash; ${escape(desc)}</li>`).join('\n')}\n  </ul>` : '',
    ...(section.after || []).map(p => `  <p>${escape(p)}</p>`)
  ].filter(Boolean).join('\n')).join('\n\n');
  const faq = page.faq.map(([q, a]) => `  <h3>${escape(q)}</h3>\n  <p>${escape(a)}</p>`).join('\n');
  const related = page.related.map(slug => {
    const target = bySlug(slug);
    const crossLanguage = target.lang !== page.lang;
    const label = target.title + (crossLanguage ? ` (${text.otherLanguage})` : '');
    return `      <li><a href="../${slug}/"${crossLanguage ? ` hreflang="${target.lang}"` : ''}>${escape(label)}</a></li>`;
  }).join('\n');
  const webPage = { '@context': 'https://schema.org', '@type': 'WebPage', name: page.h1, description: page.description, url: pageUrl, inLanguage: page.lang, keywords: page.keyword, isPartOf: { '@type': 'WebSite', name: 'Borelytics', url: base } };
  const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: text.homeLabel, item: homeUrl },
    { '@type': 'ListItem', position: 2, name: page.title, item: pageUrl }
  ] };
  const faqPage = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: page.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return `<!doctype html>
<html lang="${page.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#091522">
<meta name="description" content="${escape(page.description)}">
<meta name="robots" content="index,follow">
<title>${escape(fullTitle)}</title>
<link rel="canonical" href="${pageUrl}">
${pageHreflang}
<meta property="og:title" content="${escape(fullTitle)}">
<meta property="og:description" content="${escape(page.description)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${pageUrl}">
<meta property="og:site_name" content="Borelytics">
<meta property="og:image" content="${base}icons/icon-512.png">
<meta property="og:image:alt" content="Borelytics">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${escape(fullTitle)}">
<meta name="twitter:description" content="${escape(page.description)}">
<meta name="twitter:image" content="${base}icons/icon-512.png">
<link rel="icon" type="image/svg+xml" href="../borelytics-mark.svg">
<link rel="stylesheet" href="../seo-pages.css">
${jsonLd(webPage)}
${jsonLd(breadcrumb)}
${jsonLd(faqPage)}
</head>
<body>
<header class="seo-header">
  <a class="seo-brand" href="${homeHref}"><img src="../borelytics-mark.svg" alt="">Borelytics</a>
  <a class="seo-cta" href="${homeHref}">${escape(text.headerCta)}</a>
</header>
<main class="seo-main">
  <nav class="seo-breadcrumb" aria-label="Breadcrumb">
    <ol>
      <li><a href="${homeHref}">${escape(text.homeLabel)}</a></li>
      <li aria-current="page">${escape(page.title)}</li>
    </ol>
  </nav>
  <h1>${escape(page.h1)}</h1>
  <p class="seo-lede">${escape(page.lede)}</p>

${sections}

  <div class="seo-callout">
    <h3>${escape(text.ctaTitle)}</h3>
    <p>${escape(text.ctaText)}</p>
    <p><a class="seo-cta" href="${homeHref}">${escape(text.ctaButton)}</a></p>
  </div>

  <h2>${escape(text.faqTitle)}</h2>
${faq}

  <section class="seo-related" aria-label="${escape(text.relatedTitle)}">
    <h2>${escape(text.relatedTitle)}</h2>
    <ul>
      <li><a href="${homeHref}">${escape(text.homeLink)}</a></li>
${related}
    </ul>
  </section>
</main>
<footer class="seo-footer">
  <p>&copy; Borelytics &middot; <a href="${homeHref}">${escape(text.footer)}</a></p>
</footer>
</body>
</html>
`;
}

const seoPages = loadSeoPages();
const rendered = seoPages.map(page => {
  const html = renderSeoPage(page);
  return { page, html, words: countWords(html.slice(html.indexOf('<main'), html.indexOf('</main>'))) };
});
const outOfRange = rendered.filter(({ words }) => words < SEO_MIN_WORDS || words > SEO_MAX_WORDS);
if (outOfRange.length) {
  throw new Error(`seo-keywords.json: pages must have ${SEO_MIN_WORDS}-${SEO_MAX_WORDS} words: ` + outOfRange.map(({ page, words }) => `${page.slug} (${words})`).join(', '));
}

// Normalise line endings so builds are identical on CRLF (Windows) checkouts.
const template = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
for (const language of languages) {
  const output = language === 'nb' ? 'index.html' : path.join(language, 'index.html');
  fs.mkdirSync(path.dirname(path.join(__dirname, output)), { recursive: true });
  fs.writeFileSync(path.join(__dirname, output), render(template, language));
}
for (const { page, html } of rendered) {
  fs.mkdirSync(path.join(__dirname, page.slug), { recursive: true });
  fs.writeFileSync(path.join(__dirname, page.slug, 'index.html'), html);
}
const sitemap = generateSitemap(languages, seoPages);
fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), sitemap);
console.log(`Generated ${languages.length} language pages, ${seoPages.length} SEO landing pages and sitemap.xml`);
