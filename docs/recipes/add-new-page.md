# Recipe: add a new page

Steps to add a new top-level page, e.g. `/settings`.

## 1. Create the page component

`src/pages/settings.tsx`:

```tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16">
      <Card>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
        </CardHeader>
        <CardContent>{/* … */}</CardContent>
      </Card>
    </div>
  );
}
```

- One file per route, default export
- PascalCase component name ending in `Page`
- Wrap in the standard container (`max-w-*xl px-6 py-16`)

## 2. Register the route (lazy-loaded)

`src/router.tsx`:

```tsx
const SettingsPage = lazy(() => import('@/pages/settings'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      // … existing routes
      {
        path: 'settings',
        element: (
          <ProtectedRoute>
            <SettingsPage />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);
```

- Wrap in `<ProtectedRoute>` if it requires auth
- `errorElement` is inherited from the parent layout

## 3. Add a nav link (optional)

`src/components/layout/header.tsx`:

```tsx
const authedLinks = [
  { to: '/dashboard', labelKey: 'nav.dashboard' as const },
  { to: '/posts', labelKey: 'nav.posts' as const },
  { to: '/settings', labelKey: 'nav.settings' as const },
];
```

And add the i18n key in both locales:

```json
// src/locales/en/common.json
"nav": { "settings": "Settings" }

// src/locales/vi/common.json
"nav": { "settings": "Cài đặt" }
```

## 4. Add an E2E test

`tests/e2e/settings.spec.ts`:

```ts
import { test, expect } from '@playwright/test';

test('settings page renders for authenticated user', async ({ page }) => {
  // log in first
  await page.goto('/login');
  await page.getByLabel('Email').fill('demo@example.com');
  await page.getByLabel('Password').fill('password');
  await page.getByRole('button', { name: /sign in/i }).click();

  await page.goto('/settings');
  await expect(page.getByRole('heading', { name: /settings/i })).toBeVisible();
});
```

## 5. Verify

```bash
bun run type-check && bun run lint && bun run test && bun run build
bun dev   # navigate to /settings, check the link, check 404 if not logged in
```
