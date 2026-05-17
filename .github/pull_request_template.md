# Summary

<!-- 1-3 sentences explaining what changed and why. -->

## Type of change

- [ ] feat — new user-facing feature
- [ ] fix — bug fix
- [ ] refactor — internal change, no behavior diff
- [ ] docs — documentation only
- [ ] test — tests only
- [ ] chore — tooling / build / CI
- [ ] perf — performance improvement
- [ ] ci — CI/CD config
- [ ] build — bundle / dependency change

## Screenshots / recordings (UI changes)

<!-- Drop screenshots, gifs, or Loom links for any visual change. -->

## How to verify

```bash
bun install
bun run type-check && bun run lint && bun run test && bun run build
bun dev  # then walk through the steps below
```

- [ ] Step 1
- [ ] Step 2

## Checklist

- [ ] Tests added / updated (unit + E2E where applicable)
- [ ] `bun run type-check` passes
- [ ] `bun run lint` passes
- [ ] `bun run test` passes (coverage ≥ 80%)
- [ ] `bun run build` passes
- [ ] `bun run security:scan` passes
- [ ] No new `console.log`, `TODO`, or commented-out blocks
- [ ] No secret-shaped values behind `VITE_*`
- [ ] CHANGELOG updated if user-visible
- [ ] Docs updated (README / ADR / recipe) if architectural

## Related issues

<!-- Closes #123, refs #456 -->
