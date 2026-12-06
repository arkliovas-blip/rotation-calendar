'use strict';

const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

const files = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/styles.css': ['styles.css', 'text/css; charset=utf-8'],
  '/theme.css': ['theme.css', 'text/css; charset=utf-8'],
  '/preferences.css': ['preferences.css', 'text/css; charset=utf-8'],
  '/palettes.css': ['palettes.css', 'text/css; charset=utf-8'],
  '/print.css': ['print.css', 'text/css; charset=utf-8'],
  '/pdf.css': ['pdf.css', 'text/css; charset=utf-8'],
  '/manifest.webmanifest': ['manifest.webmanifest', 'application/manifest+json; charset=utf-8'],
  '/sw.js': ['sw.js', 'text/javascript; charset=utf-8'],
  '/pwa.js': ['pwa.js', 'text/javascript; charset=utf-8'],
  '/calendar-export.js': ['calendar-export.js', 'text/javascript; charset=utf-8'],
  '/local-time.js': ['local-time.js', 'text/javascript; charset=utf-8'],
  '/google-config.js': ['google-config.js', 'text/javascript; charset=utf-8'],
  '/icons/icon-192.png': ['icons/icon-192.png', 'image/png'],
  '/icons/icon-512.png': ['icons/icon-512.png', 'image/png'],
  '/sitemap.xml': ['sitemap.xml', 'application/xml; charset=utf-8'],
  '/vendor/html2canvas.min.js': ['vendor/html2canvas.min.js', 'text/javascript; charset=utf-8'],
  '/vendor/jspdf.umd.min.js': ['vendor/jspdf.umd.min.js', 'text/javascript; charset=utf-8'],
  '/vendor/html2canvas.LICENSE.txt': ['vendor/html2canvas.LICENSE.txt', 'text/plain; charset=utf-8'],
  '/vendor/jspdf.LICENSE.txt': ['vendor/jspdf.LICENSE.txt', 'text/plain; charset=utf-8'],
  '/borelytics-mark.svg': ['borelytics-mark.svg', 'image/svg+xml'],
  '/offshore-background.png': ['offshore-background.png', 'image/png'],
  '/offshore-complete.png': ['offshore-complete.png', 'image/png'],
  '/offshore-scene.png': ['offshore-scene.png', 'image/png'],
  '/offshore-clean.jpg': ['offshore-clean.jpg', 'image/jpeg'],
  '/offshore-grid.svg': ['offshore-grid.svg', 'image/svg+xml'],
  '/offshore-hero.jpg': ['offshore-hero.jpg', 'image/jpeg'],
  '/robots.txt': ['robots.txt', 'text/plain; charset=utf-8'],
  '/LICENSE': ['LICENSE', 'text/plain; charset=utf-8'],
  '/engine.js': ['engine.js', 'text/javascript; charset=utf-8'],
  '/i18n.js': ['i18n.js', 'text/javascript; charset=utf-8'],
  '/app.js': ['app.js', 'text/javascript; charset=utf-8'],
  '/seo-pages.css': ['seo-pages.css', 'text/css; charset=utf-8']
};
const seoSlugs = JSON.parse(require('node:fs').readFileSync(path.join(__dirname, 'seo-keywords.json'), 'utf8'))
  .map(page => page.slug)
  .filter(slug => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug));
for (const page of seoSlugs) {
  files['/' + page + '/'] = [page + '/index.html', 'text/html; charset=utf-8'];
  files['/' + page + '/index.html'] = files['/' + page + '/'];
}
for (const language of ['en', 'lt', 'es', 'pt', 'da', 'nl', 'sv']) {
  files['/' + language + '/'] = [language + '/index.html', 'text/html; charset=utf-8'];
  files['/' + language + '/index.html'] = files['/' + language + '/'];
}

function createServer() {
  return http.createServer(async (req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    const pathname = req.url.split('?')[0];
    const file = Object.hasOwn(files, pathname) ? files[pathname] : null;
    if (!file) {
      res.writeHead(404).end('Not found');
      return;
    }
    try {
      const contents = await fs.readFile(path.join(__dirname, file[0]));
      res.writeHead(200, {
        'Content-Type': file[1],
        'Content-Length': contents.length,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': "default-src 'self'; script-src 'self' https://accounts.google.com/gsi/client; connect-src 'self' https://accounts.google.com/gsi/ https://www.googleapis.com; frame-src 'self' https://accounts.google.com/gsi/; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://accounts.google.com/gsi/style; frame-ancestors 'none'; base-uri 'none'"
      });
      res.end(req.method === 'HEAD' ? undefined : contents);
    } catch (error) {
      console.error('Unable to serve built file:', error);
      res.writeHead(500).end('Application files unavailable.');
    }
  });
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  createServer().listen(port, '0.0.0.0', () => console.log('Borelytics Shift Calendar listening on port ' + port));
}

module.exports = { createServer };
