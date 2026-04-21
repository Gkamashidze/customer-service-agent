# Testing Rules

## Automatic Triggers
These run automatically — user never needs to ask:

| Trigger | Action |
|---------|--------|
| Created/modified .tsx, .vue, .html, .css | Visual screenshot verification |
| Created/modified API route or server function | Run endpoint test |
| Bug fix requested | Write regression test FIRST, then fix |
| Before every git commit | Run full test suite |
| After npm/pip install | Run existing tests |
| New function or module created | Write at least 1 unit test |
| Modified auth or auth logic | Run full auth flow test |

## Test Requirements
- Every new function: happy path + 1 error case minimum
- Every bug fix: regression test written BEFORE the fix
- Every utility: edge cases (empty, null, boundary values)
- Coverage target: 80%+ for new files, 90%+ for auth/payments

## Verification Flow (after every change)
1. Auto-checkpoint
2. Run unit tests — fix before proceeding if they fail
3. UI changed? → Playwright screenshot → show user
4. API changed? → test endpoint → show response
5. Show results to user
6. User approves? → commit. No? → fix and repeat.

## Pre-Commit Rules
- NEVER use --no-verify to skip hooks
- NEVER commit with failing tests
- NEVER disable test files to make tests "pass"
- If failing after 3 attempts → inform user in Georgian

## Framework Detection
- vitest.config.* or jest.config.* → use that framework
- pytest.ini or conftest.py → use pytest
- playwright.config.* → use Playwright for E2E
- No framework + 3+ source files → set up Vitest (Node) or Pytest (Python)
