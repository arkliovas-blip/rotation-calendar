SHIFT CALENDAR

A free shift rotation calendar. A new tab starts with a fictional example;
each user can create their own rotation, work labels and personal events.
Calendar data and preferences are stored only for the current browser tab
using sessionStorage, not by IP address; the application server does not
receive them. Google Calendar receives selected schedule events if the user
explicitly authorizes an export.
Closing the tab normally clears them. A duplicated tab may inherit a copy
of its opener's session data, and browser session restoration can retain it.
On a shared computer, close the tab and clear browser data when finished.
Browser or hosting providers may still collect standard connection logs.

Open index.html locally, or run npm start with Node.js 18 or newer and open
http://localhost:3000. The browser libraries in vendor/ are included for
offline use; their licenses are in that directory. Static hosting also works:
upload index.html, the JavaScript, CSS, SVG, vendor/, icons/, manifest.webmanifest,
LICENSE, sitemap.xml and robots.txt together. Set PORT for the optional server.

Choose a calendar range (one, two, six or twelve months), then choose
Landscape or Portrait and press PDF to download the selected range on one A4
page. The calendar is rendered as an image in the PDF, so its text is not
selectable. Landscape is the default. To print directly, use Print and select
A4 in the browser print dialog. Browser or printer settings such as paper size,
orientation, scale and margins can override the print layout.

Save keeps the calendar in the current tab. Export my data backs it up as
JSON before closing; these backups contain private information. Import data
restores a backup. Data is not synchronized between devices. The color theme
and an optional PNG, JPEG or WebP background (up to 2 MB) also stay only in
the current tab. Background images are not included in calendar backups.
The optional company logo is also limited to the tab and is not in backups.
The interface defaults to Norwegian Bokmal and also supports English,
Lithuanian, Spanish and European Portuguese. A language selected in a tab
remains selected for that tab's session.

The code is licensed under GPL-3.0-only; see LICENSE. To publish, create a
public repository and enable static hosting or deploy the Node.js server.
The page title, description and robots.txt support search discovery. Once the
public HTTPS URL exists, submit it to Google Search Console; indexing and
appearance on google.com or google.no are not guaranteed.

See README.md for sharing, Google Calendar setup, PWA installation, deployment
and testing instructions. Google export is a one-time copy, not live sync.
