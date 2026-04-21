# 001: Project Initialized with Claude Code /setup

## Date
2026-04-21

## Status
accepted

## Context
New project customer-service-agent initialized from scratch using Claude Code /setup skill.

## Decision
Use Claude Code /setup to bootstrap the project infrastructure before defining the tech stack.

## Reasoning
Establishes security rules, CI/CD, and collaboration patterns from day one, regardless of which technology is chosen later.

## Consequences
All future development follows the rules in .claude/rules/ and benefits from the GitHub Actions workflows.
