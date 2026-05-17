import { useTranslation } from 'react-i18next';
import { Link, NavLink } from 'react-router';

import { LanguageToggle } from '@/components/layout/language-toggle';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { useAuth } from '@/hooks/use-auth';
import { cn } from '@/lib/cn';

const navLinks = [
  { to: '/', labelKey: 'nav.home' as const, end: true },
  { to: '/contact', labelKey: 'nav.contact' as const, end: false },
];

const authedLinks = [
  { to: '/dashboard', labelKey: 'nav.dashboard' as const },
  { to: '/posts', labelKey: 'nav.posts' as const },
];

export function Header() {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuth();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-6">
        <Link to="/" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" />
          react-ecc-starter
        </Link>

        <nav aria-label="Main" className="hidden gap-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  'text-muted-foreground transition-colors hover:text-foreground',
                  isActive && 'text-foreground',
                )
              }
            >
              {t(link.labelKey)}
            </NavLink>
          ))}
          {isAuthenticated
            ? authedLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    cn(
                      'text-muted-foreground transition-colors hover:text-foreground',
                      isActive && 'text-foreground',
                    )
                  }
                >
                  {t(link.labelKey)}
                </NavLink>
              ))
            : null}
        </nav>

        <div className="flex items-center gap-1">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
