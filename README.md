# Borelytics Rotation Calendar

A free, open-source shift and rotation calendar for offshore, onshore and
other shift workers. Norwegian Bokmål is the default; English, Lithuanian,
Spanish, European Portuguese, Danish, Dutch and Swedish are also available.

## Features

- Custom rotations, including 2/4, 2/3, 14/14, 14/21 and 14/28, and weekly
  day/night alternation.
- One-, two-, six- and twelve-month views, custom colors, personal events,
  exceptions, partner overlay and optional background images.
- Download a one-page A4 PDF, export up to five years as ICS, or print using
  the separate Print button. The PDF contains an image of the calendar.
  Personal event markers visible on the calendar may appear in the PDF;
  personal events are not included in ICS exports or schedule links.
  An optional company logo can replace the default logo for PDF and print;
  it stays in the current tab and is not included in JSON backups.
- Share a schedule link, PDF or ICS file. Links contain the rotation, colors,
  work-day exceptions and visible period, but exclude personal events, notes,
  crew and partner data. Custom labels are included and may be sensitive.
  Download the PDF before sharing it. If the browser cannot share files
  natively, the share button downloads the file for manual attachment instead.
- Optional one-time export to Google Calendar after Google OAuth is configured.
  Alternatively, follow the in-app instructions to import the ICS file into
  Google Calendar on a computer. Neither option synchronizes later edits.
- Installable PWA with an offline cache after the first successful online visit.
  Google export and native sharing require network or platform support.
- In-app Help explains navigation, setup, saving, exports and installation in
  every supported language.
- Today returns to the current period and briefly shows the device's local
  time and its next clock-offset change, if one is found within two years.
  Move the clock using its drag control (mouse, touch or arrow keys); it closes
  eight seconds after the last move.
  Clock changes use the device's time-zone rules and may reflect rule changes
  other than daylight saving time.

## Screenshots

Open the application and choose a calendar view and color theme to preview it.
Screenshots can be added here after the public deployment is ready.

## Installation

Download or clone this repository. Open `index.html` directly for basic offline
use, or run the included static server with Node.js 18 or newer:

```sh
npm start
```

Visit `http://localhost:3000`. Bundled browser libraries in `vendor/` are
available offline; see their license files. PWA installation and service
workers require HTTPS or localhost and do not work from a `file:` URL.

## Local development

Run `npm install` to install the pinned dependencies when needed,
then `npm test` for the engine, exports, translations and server tests.
The application itself uses the checked-in browser bundles in `vendor/`.
The Norwegian root `index.html` is the shared application template.
After changing it, `i18n.js`, `seo-keywords.json` or `build-pages.js`, run
`npm run build:pages` and commit the generated `en/`, `lt/`, `es/`, `pt/`,
`da/`, `nl/` and `sv/` pages, the SEO landing pages and `sitemap.xml`. Each
page has static localized search content and shares the same application
scripts and styles. The URL determines the language; switching languages
keeps the query string and this tab's current calendar. Offline use of all
language pages requires the first successful online service-worker installation.
Calendar data and preferences are stored in the current browser tab. Use JSON
export to keep a backup before closing it. No calendar data is sent to the
application server; Google receives selected schedule events only if the user
explicitly authorizes Google Calendar export.

SEO landing pages (such as `turnusplan/`, `2-4-rotasjon/` and
`offshore-rotation/`) are generated entirely from `seo-keywords.json`. Each
entry defines the slug, language (`nb` or `en`), title, meta description, H1,
lead paragraph, 4-6 content sections, FAQ and related page slugs. The build
adds the call-to-action, breadcrumb, internal links and WebPage,
BreadcrumbList and FAQPage structured data, and fails if a page has fewer
than 600 or more than 1000 words, duplicate metadata or a broken related
link. To add a page, add an entry to `seo-keywords.json` and run
`npm run build:pages`; the sitemap and local server pick it up automatically.

The primary workflow links rotation setup, calendar view and export. The
optional personal planner, partner overlay and appearance/data settings remain
available below export. PDF and Print remain separate actions.
The complete offshore artwork is displayed proportionally in the introductory
section and cached for offline use; custom background settings continue to
affect the rest of the page.

## GitHub Pages deployment

1. Create a public repository named `rotation-calendar`, upload the files,
   including `vendor/` and `icons/`, and enable Pages from the default branch.
2. The production URL is
   `https://arkliovas-blip.github.io/rotation-calendar/`. If the real address
   differs, update the base URL in `build-pages.js`, regenerate the pages and
   sitemap, and update `robots.txt` before publication.
3. Submit the public sitemap URL in Google Search Console. Indexing and search
   rankings are not guaranteed. For a project site, GitHub Pages serves this
   repository's `robots.txt` under `/rotation-calendar/`; crawlers look for
   `robots.txt` at the domain root. To use its sitemap directive, add it to
   the root site's `robots.txt`, or submit the sitemap in Search Console.

GitHub Pages is HTTPS. In compatible desktop and Android browsers use the
browser's Install option. On iPhone or iPad use the browser's Share menu and
choose Add to Home Screen; availability depends on the browser and OS.

## Google Calendar configuration

Create a Google Cloud project, enable the Google Calendar API, configure its
OAuth consent screen, and create a Web application OAuth client. Add the
deployed site's **origin** (for example `https://arkliovas-blip.github.io`)
and any local development origin to its authorized JavaScript origins. Put
the public client ID, not a client secret, in `google-config.js`. Depending on
the Google Cloud publishing status, test users or Google verification may be
required. See the [Google Identity setup guide](https://developers.google.com/identity/oauth2/web/guides/get-google-api-clientid).

Google export requests access to events on calendars owned by the user. It
adds events to the primary calendar and can stop partway on errors; the
interface reports the count. Retrying the same unchanged export skips
existing event IDs, but changing an exported schedule can create new events.
Review or remove previous exports before exporting a changed schedule.

## Contributing

Open an issue describing the bug or proposed change. For a pull request,
keep changes focused, add relevant tests, run `npm test`, and describe the
behavior and any compatibility implications. Do not include personal calendar
data, access tokens or secrets in issues, logs or pull requests.

## License

The project is GPL-3.0-only; see `LICENSE`. It has not been relicensed to MIT
because the rights to relicense the existing code have not been confirmed.
Third-party bundles retain their own licenses in `vendor/`.
