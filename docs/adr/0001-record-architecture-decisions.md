# 1. Record architecture decisions

- Status: Accepted
- Date: 2026-05-17

## Context

We need a lightweight, version-controlled way to capture meaningful technical decisions, the reasoning, and the alternatives considered. Without this, the "why" rots out of memory and future contributors re-litigate the same trade-offs.

## Decision

We will use **Architecture Decision Records (ADRs)** as proposed by Michael Nygard. ADRs live in `docs/adr/` as numbered Markdown files (`NNNN-short-slug.md`).

Each ADR has the structure:

- **Status**: Proposed | Accepted | Superseded by ADR-XXXX | Deprecated
- **Date**: ISO date
- **Context**: what problem are we solving, what forces are at play
- **Decision**: the choice we made (concise, imperative)
- **Consequences**: positive, negative, and neutral outcomes — the trade-offs we accepted

## Consequences

- **Positive**: future contributors can read the file and understand why the code looks the way it does; new ADRs supersede old ones rather than rewriting history.
- **Negative**: a small process overhead — but trivial compared to losing context.
- **Neutral**: the `architecture-decision-records` skill in `.claude/skills/` can auto-detect decision moments during Claude Code sessions and propose ADR scaffolds.
