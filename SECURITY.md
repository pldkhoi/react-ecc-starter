# Security Policy

## Supported versions

This project is a starter template; the `main` branch is the only supported version. Forks are responsible for their own security review.

| Version | Supported |
| ------- | --------- |
| main    | ✅        |
| < main  | ❌        |

## Reporting a vulnerability

**Please do NOT open a public GitHub issue for security vulnerabilities.**

Email the maintainer directly with subject `[SECURITY] react-ecc-starter`:

- Maintainer: see `git log --format='%ae' -1 main`
- Or open a private security advisory via the GitHub UI: `Security` → `Advisories` → `Report a vulnerability`

Include:

- A description of the issue and the impact
- Steps to reproduce (ideally a minimal proof-of-concept)
- The commit SHA / version affected
- Suggested mitigation if you have one

You should expect an acknowledgement within **3 business days** and an initial assessment within **7 business days**.

## Disclosure process

1. Report received → acknowledged within 3 business days
2. Triage + reproduce → severity classified using [CVSS 3.1](https://www.first.org/cvss/calculator/3.1)
3. Fix prepared on a private branch
4. Coordinated disclosure: fix lands on `main`, CHANGELOG updated, advisory published
5. Credit reporter (if desired)

## Hardening already in place

- **AgentShield 1.4** scans the repo + `.claude/` assets (`bun run security:scan`) for prompt injection, secret leaks, dangerous tool grants
- **`pre:edit-write:vite-public-env-guard` hook** blocks any Write/Edit that would put a secret-shaped value behind a `VITE_*` prefix (which would ship to every visitor)
- **`.claude/settings.json`** denies `git push --force` to `main`, denies `--no-verify`, restricts shell commands to a curated allowlist
- **ESLint flat config** with `jsx-a11y` + `react-hooks` + `typescript-eslint` strict
- **TypeScript strict** mode with `verbatimModuleSyntax`, `noUnusedLocals`, `noUnusedParameters`
- **Vitest coverage threshold ≥ 80%** enforced

## Known scope limits

This is a **pure client-side SPA** — there is no SSR, no server runtime, no place to hide secrets. Anything that needs a real secret (Stripe key, OAuth client secret, third-party server tokens) MUST live behind a backend you proxy to. Do not try to hide credentials in a `VITE_*` variable; they will be in every visitor's browser bundle.

## Security checklist for contributors

Before opening a PR that touches authentication, user input handling, or external API calls:

- [ ] No hardcoded secrets, tokens, or credentials
- [ ] User input validated with Zod at boundaries
- [ ] No `dangerouslySetInnerHTML` without a vetted sanitizer
- [ ] Network calls go through `src/lib/http-client.ts` (typed, abortable, schema-validated)
- [ ] Auth headers handled by the http client, not constructed by hand
- [ ] Error messages don't leak stack traces or internal paths in production
- [ ] Ran `bun run security:scan` locally
- [ ] Ran the [security-reviewer](./.claude/agents/security-reviewer.md) agent

## Third-party dependencies

We track dependencies via Dependabot (weekly). Run `bun outdated` periodically and audit advisories at https://github.com/advisories.
