import type { Post } from '@/types/post';

export const mockUser = {
  id: 'user-1',
  email: 'demo@example.com',
  name: 'Demo User',
};

export const mockToken = 'mock-token-demo';

let nextId = 6;

export function nextPostId(): string {
  return String(nextId++);
}

export const initialPosts: Post[] = [
  {
    id: '1',
    title: 'Welcome to react-ecc-starter',
    body: 'This boilerplate ships with auth scaffolding, theming, forms, i18n, and a typed HTTP layer wired to MSW so you can iterate against realistic data immediately.',
    authorId: 'user-1',
    createdAt: '2026-01-04T09:00:00Z',
  },
  {
    id: '2',
    title: 'Optimistic updates with TanStack Query',
    body: 'The hooks in src/hooks/use-*-mutation.ts demonstrate the snapshot + rollback pattern. Try deleting a post — the UI updates immediately and rolls back on failure.',
    authorId: 'user-1',
    createdAt: '2026-01-08T11:30:00Z',
  },
  {
    id: '3',
    title: 'Tailwind v4 + shadcn/ui pattern',
    body: 'No tailwind.config.ts — design tokens live in @theme {} inside global.css. Primitives are owned in-repo without the shadcn CLI, easy to extend.',
    authorId: 'user-1',
    createdAt: '2026-02-01T14:15:00Z',
  },
  {
    id: '4',
    title: 'Accessibility-first defaults',
    body: 'Focus rings, skip link, semantic landmarks, ARIA roles, and prefers-reduced-motion are wired by default. axe-clean out of the box.',
    authorId: 'user-1',
    createdAt: '2026-03-12T08:45:00Z',
  },
  {
    id: '5',
    title: 'Security baked in',
    body: 'AgentShield scans .claude/ and the repo. The vite-public-env-guard hook blocks accidental secret leaks into VITE_* variables.',
    authorId: 'user-1',
    createdAt: '2026-04-22T16:20:00Z',
  },
];
