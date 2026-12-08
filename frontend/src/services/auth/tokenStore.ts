/**
 * Access token SOLO EN MEMORIA (docs/02): se pierde al recargar y se recupera con /auth/refresh.
 * Nunca en localStorage/sessionStorage. Lo leerá el httpClient para la cabecera Authorization.
 */
export class TokenStore {
  private token: string | null = null;

  get(): string | null {
    return this.token;
  }

  set(token: string): void {
    this.token = token;
  }

  clear(): void {
    this.token = null;
  }
}
