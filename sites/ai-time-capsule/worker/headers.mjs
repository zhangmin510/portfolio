// Security headers for every page and file. wrangler.jsonc sends only /api/* to the Worker, so
// Cloudflare serves pages and files itself: scripts/build-cloud.mjs writes these headers to
// dist-cloud/_headers for them, and the Worker adds the same ones to anything it serves from ASSETS.
// static.cloudflareinsights.com serves the Cloudflare Web Analytics beacon, which reports to
// this site's own /cdn-cgi/rum, so connect-src stays 'self'.
export const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self'; connect-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'",
};

export const headersFile = () => ['/*', ...Object.entries(SECURITY_HEADERS).map(([name, value]) => `  ${name}: ${value}`), ''].join('\n');
