import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
export async function loadPlaywright() {
  const candidates = ['playwright', '/usr/lib/node_modules/playwright'];
  for (const c of candidates) {
    try { return require(c); } catch { /* try next */ }
  }
  throw new Error('playwright module not resolvable (tried local + /usr/lib/node_modules)');
}
