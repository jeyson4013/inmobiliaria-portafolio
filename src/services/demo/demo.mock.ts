import type { TokenStore } from '../auth/tokenStore';
import { simulateLatency } from '../mockUtils';
import type { IDemoService } from './demo.service';
import { mutateDemoDb, resetDemoDb } from './demoDb';
import type { MockBackend } from './mockBackend';

/** "Reiniciar demo": vuelve al estado inicial y deja constancia en la bitácora. */
export class MockDemoService implements IDemoService {
  private readonly backend: MockBackend;
  private readonly tokens: TokenStore;

  constructor(backend: MockBackend, tokens: TokenStore) {
    this.backend = backend;
    this.tokens = tokens;
  }

  async reset(): Promise<void> {
    await simulateLatency(200, 400);
    await this.backend.ready();
    // Quién reinicia (antes de borrar). Sin sesión: "visitante".
    let actor: { id: string | null; role: 'admin' | 'user' | null; email: string } = {
      id: null,
      role: null,
      email: 'visitante@demo',
    };
    try {
      const user = this.backend.authenticate(this.tokens.get());
      actor = { id: user.id, role: user.role, email: user.email };
    } catch {
      // Sin sesión válida.
    }

    await resetDemoDb(this.backend.now());
    this.backend.forgetAllAccessTokens();
    this.tokens.clear();
    mutateDemoDb((db) => this.backend.audit(db, 'demo.reset', actor));
  }
}
