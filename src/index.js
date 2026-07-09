/**
 * auth0-sdk · sovereign wrapper for Auth0
 * Auth
 *
 * Auto-generated from target docs · 2026-07-09
 * generic HTTP client
 *
 * Docs (upstream): https://auth0.com/docs/api
 * Homepage: https://auth0.com
 */

export class Auth0 {
  constructor({ apiKey, baseURL = 'https://auth0.com', headers = {} } = {}) {
    this.apiKey = apiKey;
    this.baseURL = baseURL;
    this.headers = {
      
      
      ...headers
    };
  }

  /** Not yet implemented — this API's OpenAPI spec was not machine-parseable. Use fetch() directly against https://auth0.com/docs/api. */
  async request(path, opts = {}) {
    const res = await fetch(this.baseURL + path, { ...opts, headers: { ...this.headers, ...opts.headers } });
    if (!res.ok) throw new Error('auth0 ' + res.status);
    return res.json();
  }
}

export default Auth0;

// Metadata
export const meta = {
  "name": "Auth0",
  "category": "Auth",
  "homepage": "https://auth0.com",
  "docs_url": "https://auth0.com/docs/api",
  "endpoints_count": 0
};
