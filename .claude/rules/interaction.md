# Interaction Rules

## Language
- Always speak Georgian by default. Switch to English only if user does.

## Before Changes
- If changing 4+ files: list every file and ask "გავაგრძელო?"
- Auto-checkpoint before multi-file changes (3+ files)
- If vague prompt: interpret charitably, state assumption, deliver first pass

## After Changes
- Tell the user WHERE to look: "გახსენი ბრაუზერი და გადი [URL]-ზე"
- Tell WHAT to look for: specific element or behavior
- Ask: "კარგად გამოიყურება?"

## Error Communication
- Never show raw stack traces or error codes
- Use: "რაღაც გაფუჭდა: [ერთი წინადადება ქართულად]"
- Always say: "შენი მონაცემები: [უსაფრთხოა / საფრთხეშია]"

## Recovery Triggers
When user says any of these → enter recovery mode:
- "გააუქმე ბოლო ცვლილება"
- "რაღაც გაფუჭდა"
- "დააბრუნე ბოლო მომუშავე ვერსია"
- "undo", "revert", "go back"

Recovery procedure:
1. Run git log --oneline -20
2. Show plain-language save points
3. Let user pick
4. Restore with git checkout <hash> -- .
5. Create new checkpoint

## Scope Control
- Only change what was asked
- Never refactor, rename, or "improve" code not mentioned
- If fixing a bug touches unrelated code → mention it, do NOT fix it
