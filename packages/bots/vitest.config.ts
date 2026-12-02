import { defineConfig } from 'vitest/config';

// Several tests play whole games with Monte-Carlo bots: 5 s is too short on a busy 2-4 core machine.
export default defineConfig({
  test: { testTimeout: 30_000 },
});
