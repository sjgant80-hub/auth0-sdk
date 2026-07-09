/**
 * auth0-sdk TypeScript declarations
 */
export interface Auth0Options {
  apiKey?: string;
  baseURL?: string;
  headers?: Record<string, string>;
}

export class Auth0 {
  constructor(options?: Auth0Options);
  request(path: string, opts?: RequestInit): Promise<any>;
}

export default Auth0;

export const meta: {
  name: string;
  category: string;
  homepage: string;
  docs_url: string;
  endpoints_count: number;
};
