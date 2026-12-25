import portfolio from './index.js'

// Only static assets cross this boundary. Never forward preview feedback, even
// if a service were to be configured later.
export default {
  async fetch(request, env) {
    const response = await portfolio.fetch(request, { ASSETS: env.ASSETS })
    const headers = new Headers(response.headers)
    headers.set('X-Robots-Tag', 'noindex, nofollow')
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    })
  },
}
