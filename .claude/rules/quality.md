# Code Quality Rules

## Before Every Commit
- Linter must pass with zero errors
- Formatter applied (prettier / black / gofmt)
- No console.log / print statements in production code
- No hardcoded secrets or API keys
- All tests pass

## Commit Format (Conventional Commits)
feat:     new feature
fix:      bug fix
docs:     documentation only
test:     adding or fixing tests
refactor: code change that doesn't add feature or fix bug
chore:    build process, dependencies, tooling
perf:     performance improvement
ci:       CI/CD changes

## Branch Strategy
- main: production-ready only
- develop: integration branch
- feature/description: new features
- fix/description: bug fixes
Never commit directly to main.

## Code Standards
- Functions under 50 lines — extract if larger
- Files under 800 lines — split if larger
- Max 4 levels of nesting
- One responsibility per function
- Immutable patterns: spread operators, no direct mutation

## Self-Review Before Commit
1. Re-read every changed file
2. Check for security issues
3. Check for performance issues
4. Ensure error handling at every boundary
