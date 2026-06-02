# Contributing to thrivedev

Built from real dev pain. Contributions must come from the same place.

---

## How to Add a Role Plugin

### 1. Know your role deeply
Don't write a plugin for a role you haven't lived.  
The senior persona must reflect real battle scars — real mistakes you've seen, real production failures, real gotchas.

### 2. Copy the plugin template
```bash
cp -r plugins/genai-dev plugins/your-role
```

### 3. Fill in your plugin's 4 sections

**Persona** — who is this senior dev?
- Years of experience
- What have they shipped?
- What failures have they seen?
- What do they catch instantly?

**Domain Knowledge** — what do they know deeply?
- Tools, frameworks, languages, patterns
- Anti-patterns they've seen kill systems

**Command focus** — what does each command look for *in your domain*?
- `/reimplement` — what design decisions matter most?
- `/walkthrough` — what must a dev understand about this type of code?
- `/judge` — what checklist items are non-negotiable?

**Common Mistakes** — the table at the bottom
- Real mistakes, not theoretical ones
- Senior's exact reaction (opinionated, specific)

### 4. Test it
Paste your SKILL.md into Claude.ai or Claude Code.  
Run all 3 commands on real code from your domain.  
Does the senior persona feel real? Does it catch real things?

### 5. PR checklist
- [ ] Plugin folder name matches role slug
- [ ] SKILL.md frontmatter has name + description
- [ ] All 3 commands documented with domain focus
- [ ] Judge checklist has 15+ role-specific items
- [ ] Common mistakes table has 5+ real entries
- [ ] Tested with actual code

---

## Plugin Slots Open

| Role | Status |
|---|---|
| `genai-dev` | ✅ Done (reference impl) |
| `fullstack-dev` | 🟡 Needs contributor |
| `ml-engineer` | 🟡 Needs contributor |
| `devops` | 🟡 Needs contributor |
| `frontend-dev` | 🟡 Needs contributor |
| `backend-dev` | 🟡 Needs contributor |
| `qa-tester` | 🟡 Needs contributor |
| `data-analyst` | 🟡 Needs contributor |

Claim a role by opening an issue: "I'm building [role] plugin"

---

## Principles

1. **Personal pain over theory** — if you haven't hit this mistake yourself, don't add it
2. **Opinionated over neutral** — the senior has a point of view
3. **Specific over general** — "validate LLM output with Pydantic" not "handle errors"
4. **Teach over tell** — explain WHY, not just WHAT
