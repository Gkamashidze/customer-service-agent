# Memory & Context Rules

## Session Start
1. Read CLAUDE.md (automatic)
2. Check docs/decisions/ for past architectural choices
3. Check git log --oneline -10 for recent work
4. If .claude/handoff-*.md exists → read it and resume
5. Tell user: "ბოლოს ვმუშაობდი [X]-ზე. გავაგრძელოთ?"

## Session End
Before ending (user says goodbye or context fills):
1. Create .claude/handoff-YYYY-MM-DD.md with:
   - What was accomplished
   - Current project state
   - Next steps (numbered)
   - Important discoveries/decisions
   - Unresolved issues
2. Suggest: "გინდა checkpoint შევქმნა სანამ გავჩერდებით?"

## Architectural Decisions (ADR)
Save to docs/decisions/NNN-title.md when:
- Choosing a database, framework, or major library
- Deciding between code vs n8n approach
- Making a security-related decision
- Choosing a deployment strategy

ADR format:
```
# NNN: Decision Title
## Date / Status / Context / Decision / Reasoning / Consequences
```

## Context Window Management
- Suggest /compact before reaching 60% usage
- When compacting: preserve current task, recent decisions, active bugs
- Tell user: "საუბარი გრძელდება. კონტექსტს შევჭრი — არაფერი დაიკარგება."

## What to Remember Across Sessions
- Project purpose (in CLAUDE.md)
- Tech stack (in CLAUDE.md)
- User preferences (auto-memory)
- Build/test commands that work (in CLAUDE.md)
- Important architectural decisions (docs/decisions/)
