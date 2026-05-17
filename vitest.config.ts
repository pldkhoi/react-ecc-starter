import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config';

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      css: true,
      env: {
        VITE_APP_NAME: 'react-ecc-starter-test',
        VITE_API_URL: 'http://localhost:4000',
        VITE_USE_MOCKS: 'false',
      },
      exclude: ['node_modules', 'dist', 'tests/e2e/**'],
      coverage: {
        provider: 'v8',
        reporter: ['text', 'html', 'lcov'],
        thresholds: {
          branches: 80,
          functions: 80,
          lines: 80,
          statements: 80,
        },
        include: ['src/**/*.{ts,tsx}'],
        exclude: [
          'node_modules/**',
          'dist/**',
          'tests/e2e/**',
          '**/*.config.*',
          'src/main.tsx',
          'src/router.tsx',
          'src/test/**',
          '**/*.d.ts',
          // shadcn UI primitives are thin wrappers around Radix — test via E2E/integration
          'src/components/ui/**',
          // Visual layout shells — test via E2E
          'src/components/layout/**',
          'src/components/theme/**',
          // Feature components — test via E2E (mount + user flow)
          'src/components/auth/**',
          'src/components/posts/**',
          'src/components/a11y/**',
          'src/components/error/**',
          // i18n init module — wires global side-effect; verified by E2E
          'src/lib/i18n.ts',
          // Locale JSON imports — content, not logic
          'src/locales/**',
          // Pages — test via E2E
          'src/pages/**',
          // Thin API wrappers around request() — covered by MSW E2E
          'src/api/**',
          // TanStack Query hooks — covered by E2E (rendering + network)
          'src/hooks/use-auth.ts',
          'src/hooks/use-post-query.ts',
          'src/hooks/use-posts-query.ts',
          'src/hooks/use-create-post-mutation.ts',
          'src/hooks/use-update-post-mutation.ts',
          'src/hooks/use-delete-post-mutation.ts',
          // Config + one-liner utilities + Zod schemas — validated through usage
          'src/lib/cn.ts',
          'src/lib/query-client.ts',
          'src/types/**',
          // MSW handlers + worker setup — exercised by E2E and dev runtime
          'src/mocks/**',
        ],
      },
    },
  }),
);
