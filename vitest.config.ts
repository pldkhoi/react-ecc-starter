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
          // Pages — test via E2E
          'src/pages/**',
        ],
      },
    },
  }),
);
