// Header rules in Cloudflare's _headers form. wrangler.jsonc sends only /api/* to the Worker, so
// Cloudflare serves pages and files itself: cloud/build.mjs writes these rules to cloud-dist/_headers
// for them, and the Worker applies the same rules to anything it serves from ASSETS.
// static.cloudflareinsights.com serves the Cloudflare Web Analytics beacon, which reports to
// this site's own /cdn-cgi/rum, so connect-src stays 'self'.
export const SECURITY_HEADERS={'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','X-Frame-Options':'DENY','Content-Security-Policy':"default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; worker-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'"};
const revalidate={'Cache-Control':'no-cache'};
export const HEADER_RULES=[['/*',SECURITY_HEADERS],['/',revalidate],['/*.js',revalidate],['/*.css',revalidate]];

export const headersFile=()=>HEADER_RULES.map(([pattern,headers])=>[pattern,...Object.entries(headers).map(([name,value])=>`  ${name}: ${value}`)].join('\n')).join('\n')+'\n';

// Cloudflare's matching: rules apply in order, * matches any characters (/ included), and a header
// set by an earlier matching rule is appended to rather than replaced.
const matches=(pattern,pathname)=>new RegExp(`^${pattern.split('*').map(part=>part.replace(/[.+?^${}()|[\]\\]/g,'\\$&')).join('.*')}$`).test(pathname);
export function headersFor(pathname){
  const result=new Headers();
  for(const [pattern,headers] of HEADER_RULES)if(matches(pattern,pathname))for(const [name,value] of Object.entries(headers))result.has(name)?result.append(name,value):result.set(name,value);
  return result;
}
