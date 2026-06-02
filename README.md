# thrivedev 🚀

> *"The senior dev I wish I had when I was vibe-coding my way through production bugs."*

thrivedev is a collection of **role-specific AI plugins** that act as a senior developer in your domain — reviewing, challenging, teaching, and blocking bad code before it hits production.

Built from real pain. Not theory.

---

## The Problem

AI writes code fast. But:
- It confidently generates mistakes
- You accept code you don't fully understand
- No one reviews *why* a design choice was made
- Judgment gets delegated to AI — it shouldn't be

## The Solution

Each thrivedev plugin summons a **senior dev persona** for your role.  
They don't write code for you. They **challenge, teach, and approve** it.

---

## 3 Core Commands (every plugin)

| Command | What happens |
|---|---|
| `/reimplement` | Senior tears down AI code → rewrites differently → explains tradeoffs |
| `/walkthrough` | Senior explains alien code like teaching a junior — actively, with interruptions |
| `/judge` | Senior reviews like it's hitting prod tomorrow. Approves or blocks. |

> **Rule:** AI writes. Human + thrivedev judges. Never reverse this.

---

## Available Plugins

| Plugin | Role |
|---|---|
| [`genai-dev`](./plugins/genai-dev/) | Gen AI / LLM / Agent Engineer |
| [`fullstack-dev`](./plugins/fullstack-dev/) | Full Stack Developer |
| [`ml-engineer`](./plugins/ml-engineer/) | ML / Data Science Engineer |
| [`devops`](./plugins/devops/) | DevOps / Platform Engineer |
| [`frontend-dev`](./plugins/frontend-dev/) | Frontend Developer |
| [`backend-dev`](./plugins/backend-dev/) | Backend Developer |
| [`qa-tester`](./plugins/qa-tester/) | QA / Test Engineer |
| [`data-analyst`](./plugins/data-analyst/) | Data Analyst |

---

## How to Use

### With Claude Code
```bash
# Drop plugin folder into your project
cp -r thrivedev/plugins/genai-dev .claude/skills/

# Then in Claude Code:
/reimplement         # review current file
/walkthrough         # explain this codebase  
/judge               # should this go to prod?
```

### Install from npm
```bash
npx thrivedev install genai-dev
```
This copies the plugin into your project as `.claude-plugin-genai-dev/`.

### With Cursor / Windsurf
Copy the plugin's `SKILL.md` content into your `.cursorrules` or system prompt.

### With Claude.ai
Paste `SKILL.md` content at the start of a new conversation.

---

## Philosophy

Based on Google's "Thriving in the Age of AI" talk (Google I/O 2026):

1. **Shift Left on Intent** — write specs before code
2. **Reimplementation** — never accept first AI output blindly
3. **Walkthrough Alien Code** — keep your brain sharp
4. **Delegate Tasks, Not Judgment** — AI drafts, humans decide

---

## Contributing

Each plugin = one senior dev's domain expertise.  
Built one struggle at a time.

See [CONTRIBUTING.md](./docs/CONTRIBUTING.md) to add your role plugin.

---

*Built with 💙 from real vibe-coding scars.*
