# AI-Powered Development — GCC 2026 T2
## Course Topic Outline (v6 — Claude Code-centric redesign)

**Audience:** Griffith Coding Club (GCC) members, Griffith IT students, delivered online
**Format:** 5 sessions, 1 hour each
**Presenter:** Dr Larry Wen

This redesign aligns the hands-on demos with tooling students already use in
Dr Wen's other courses this year:

- **Track J — Java / IntelliJ**, aligned with **OOSD** (Object Oriented Software Development, T2)
- **Track W — JS / React / VSCode**, aligned with **MAD** (Mobile Application Development, T1), using web React instead of React Native

---

## Design decisions locked in for this redesign

1. **Track J builds a small "Tank Skirmish" demo game — not Tetris.** Tetris is the
   graded OOSD assignment, and even a separate from-scratch Tetris clone sits too
   close to it thematically. A top-down tank battle game (player tank, simple enemy
   tanks, bullets, walls, scoring) is a different classic game at a comparable
   complexity level, while still exercising the same OOP concepts OOSD cares about —
   encapsulation, a `Tank` base class with `PlayerTank`/`EnemyTank` subclasses,
   collision detection, game loop/state. No resemblance to the assessed assignment,
   so there's no academic-integrity ambiguity at all.
2. **Track W uses web React (Vite), not React Native.** React Native requires an
   emulator/simulator or a physical device setup, which adds friction for an online
   club session — students would lose time on environment setup instead of learning
   AI tools. Web React runs in the browser with zero extra install beyond Node.js,
   so everyone can follow along the same way regardless of OS. It still draws on the
   JS/component skills from MAD, just without the mobile runtime overhead.
3. **Track J and Track W are independent, parallel tracks** — no shared data or API
   between the Tank Skirmish demo and the React demo. Each is self-contained, which
   keeps every session runnable live in a single hour online.
4. Replaced the earlier "Campus Marketplace" (React + Spring Boot) project concept —
   it didn't match either course's actual stack. New projects mirror OOSD's tooling
   (IntelliJ, Java) and MAD's tooling (VSCode, JS/React) directly, without touching
   graded assignment content.
5. **Course is Claude Code-centric, not tool-neutral.** Chat-window LLMs (ChatGPT,
   Claude.ai, Gemini) and IDE completions (Copilot, Cursor) are low-ceiling tools
   students can and likely already do stumble into on their own — they get one
   session as a comparison baseline. Claude Code is treated as the tool with real
   depth and career relevance, and gets three full sessions (2–4) built as a
   **consume → produce** arc: fundamentals, then consuming existing extensibility
   (subagents/skills/MCP servers), then building your own.
6. Overall 5-session arc: **Baseline tools → Claude Code fundamentals → Advanced
   Claude Code → Claude Code at scale → Vibe coding & full workflow.**

---

## Session 1 — The AI Coding Landscape & Baseline Tools
*Foundations, fast — establish the ceiling of the "easy" tools before spending four sessions past it*

**Main topics**
- How AI coding tools work: LLMs, tokens, context windows (plain-language, not math)
- The tool categories: direct chat LLMs, IDE completions/inline chat, agentic CLI tools, browser-based builders
- What's free for students (Copilot Free, Cursor student verification, Claude/ChatGPT/Gemini free tiers)
- When AI helps vs. hurts: hallucinations, over-reliance, academic integrity, security

**Demo**
Solve one small class/component three ways, back to back, to make the comparison concrete:
(a) paste the request directly into ChatGPT/Claude.ai/Gemini and copy the answer back,
(b) Copilot/Cursor inline completions + chat in the IDE,
(c) a first glimpse of Claude Code doing the same task agentically (no explanation yet —
just "watch what's different"). This sets up the hook for why sessions 2–4 focus on (c).
Introduces both demo projects that the rest of the course builds on:
- Track J: a `Tank` class in IntelliJ (position, direction, health fields; constructor;
  `move()` stub) — the base class the Tank Skirmish game grows from
- Track W: a `ScoreBadge` React component in VSCode (props, conditional rendering)

---

## Session 2 — Claude Code Fundamentals
*The agentic loop: gather context → act → verify → iterate*

**Main topics**
- What "agentic coding" means, concretely: Claude Code reads the codebase itself
  (agentic search — grep/glob/read on demand), proposes and takes actions, and
  verifies its own work (runs tests/builds), rather than requiring you to paste
  context in
- `CLAUDE.md`: persistent project context — conventions, build/test commands,
  structure, "never do X" rules
- Permission modes as the safety dial: default (ask each time), accept-edits,
  plan mode (read-only exploration before committing to changes) — cycle with
  `Shift+Tab`
- Session management: starting (`claude`, `claude "task"`), resuming/continuing,
  `Esc` to interrupt, double-`Esc` to rewind to a checkpoint
- Core commands worth knowing by heart: `/init` (generate a starter CLAUDE.md),
  `/clear` (fresh session), `/compact` (summarize to free context), `/model`
  (switch models), `/permissions`
- Everyday interactive shortcuts: `@` for file-path autocomplete, `!` to run a
  shell command directly, pasting screenshots as context

**Demo**
- Track J (IntelliJ): agentically add wall collision detection and a `Bullet`
  class with basic firing/cooldown logic to the Tank Skirmish demo — starting in
  plan mode, then letting Claude Code execute and run tests itself
- Track W (VSCode): agentically scaffold a new component/page in the React demo
  app (e.g. a filter panel), same plan-then-execute flow

---

## Session 3 — Advanced Claude Code: Extending What It Can Do
*Consuming Claude Code's extensibility — subagents, skills, and MCP servers built by others*

**Main topics**
- Subagents: delegating a sub-task (research, review, parallel work) to an
  isolated context so it doesn't bloat the main conversation
- Skills: reusable, on-demand instruction sets Claude Code loads for specific
  tasks (e.g. code review, verification workflows) — the idea, and where to find
  existing ones
- MCP (Model Context Protocol): what it is, why it matters, and how it differs
  from a plain API integration — *consuming* a server someone else built
- Live demo connecting a real remote MCP server (GitHub) — including the
  authentication model (OAuth vs. personal access token) as a genuine
  troubleshooting example, not just a happy path
- Multi-model awareness: when a heavier/lighter model matters for a task,
  switching with `/model`

**Demo**
- Track J: agentically implement a simple `EnemyTank` subclass with basic
  movement AI, a scoring system, and level progression (more enemies per level),
  with generated JUnit tests for collision detection — using a subagent for the
  test-writing pass
- Track W: agentically scaffold a multi-file feature (e.g. a settings page with
  persisted state via localStorage) in the React demo
- Cross-track: connect the GitHub MCP server live and use it for a real task
  (e.g. opening an issue or reading a PR) against the demo repo

**Note from a live test run — GitHub MCP auth, PAT vs. OAuth (added 2026-07-09)**
Real-world troubleshooting worth using as course content, not just prep: connecting
Claude Code to GitHub's remote MCP endpoint (`api.githubcopilot.com/mcp`) via the
built-in "Authenticate" OAuth flow failed with *"Incompatible auth server: does not
support dynamic client registration"* — that endpoint doesn't support OAuth dynamic
client registration. The fix was a fine-grained personal access token passed as a
bearer header instead (`claude mcp add --transport http github ... --header
"Authorization: Bearer <PAT>"`). Good live material for "reading an error message
and finding the actual fix" rather than presenting MCP setup as always frictionless —
and a natural segue into a genuine security point: a token pasted into a terminal
session (even via a wrapped `<bash-input>` in a chat UI) can end up logged somewhere
you didn't intend, so it's worth showing students to type such commands directly in
their own terminal rather than through an intermediary.

**Note from a live test run — MCP demo, code vs. diagrams (added 2026-07-09)**
Ran a real end-to-end test of the Lucid MCP connector (create/read/edit a diagram)
ahead of building this session. Worth using as course content, not just prep:

- *What worked well:* created a UML class diagram and a use case diagram for the
  Tank Skirmish game entirely through MCP tool calls, and demonstrated all three
  capabilities (create, read, modify). It also self-corrected two real mistakes by
  reading its own output back — stripped `<<include>>`/`<<extend>>` labels, and
  mismatched style-enum casing between tools — a good live example of the "agent
  verifies its own work" loop.
- *What was noticeably worse than code generation:* layout quality (crossing lines,
  awkward routing, overlapping labels) never reached the polish of Claude Code's code
  output, even after several rounds of manual fixes. Worth explaining why, not just
  showing it:
  1. **No compiler-equivalent feedback loop** — code gets an instant pass/fail from
     running/testing; a diagram can only be checked by exporting an image and
     visually inspecting it, which is slower and fuzzier.
  2. **Less training data** — LLMs have seen vastly more well-structured code than
     one vendor's bespoke diagram JSON format.
  3. **Spatial/geometric reasoning is a known LLM weak point** — precise coordinate
     placement so shapes don't overlap is a different skill than generating
     syntactically correct code.
  4. **Inconsistent tool contracts compound it** — hit real inconsistencies mid-demo
     (lowercase vs. capitalized style enums between the create and edit tools,
     `"straight"` vs. `"diagonal"` naming, a container setting silently locking line
     routing) — the kind of rough edge mature language tooling (compilers, linters)
     doesn't have.

**Suggested framing:** don't just show the polished end result — show the actual
back-and-forth (including mistakes and fixes), live or via screenshots. It's a more
honest, more memorable illustration of "when AI helps vs. hurts" (Session 1 callback)
and of what "critically review AI output" looks like in practice, rather than an
abstract claim.

---

## Session 4 — Claude Code at Scale: Large Systems & Building Your Own Tools
*From consuming extensibility to producing it — and the context-management problem industry codebases actually have*

**Main topics**
- The large/multi-repo context problem: why "compress the whole repo into context"
  (tools like Repomix/Gitingest) is the right answer for chat-only LLMs but is
  *not* how Claude Code itself should scale — it already does agentic, on-demand
  search rather than needing the whole codebase loaded at once
- Practical context budgeting for big codebases: `CLAUDE.md` scoped per package,
  being specific about which module/concern a prompt targets, never asking it to
  load a whole monorepo at once
- The real industry answer for genuinely multi-repo work: expose cross-repo
  search as a tool Claude can call (an MCP server), rather than trying to pre-load
  everything — e.g. the GitHub MCP server's code search, or a custom internal
  code-search server
- **Hands-on: build a minimal custom MCP server** (or a custom Skill) exposing a
  project-specific tool, and have Claude Code use it — the "produce" half of the
  session 3 → 4 arc
- Brief: hooks, as the mechanism for automation that doesn't need Claude's
  reasoning at all (e.g. run a linter after every edit) — contrast with
  skills/MCP, which do involve reasoning

**Demo**
Build one small custom MCP server together (scope tightly — one tool, one clear
purpose) exposing something project-specific, e.g.:
- Track J: a tool that queries the Tank Skirmish game's level/entity data
- Track W: a tool that queries the React demo app's local mock data/API

Then have Claude Code call it live to complete a small task, closing the loop from
"here's a server someone else built" (session 3) to "here's one you built yourself."

*Scoping note:* this is the most technically demanding session in the course —
writing even a minimal MCP server needs more setup than a completions-style demo.
Consider preparing a partially-built server in advance ("let's extend this one
live") rather than building fully from scratch in the hour, to protect against
running out of time.

---

## Session 5 — Vibe Coding & Full AI-Assisted Workflow
*Rounding out the toolkit, then finishing the project*

**Main topics (first ~20 min)**
- Vibe coding: what it is (Bolt.new, Lovable, v0 — describe an app, get a working
  prototype), strengths (speed, MVPs, hackathons) vs. limits (structure,
  maintainability, correctness) — kept deliberately short, since a full hour of
  vibe coding alone doesn't have enough distinct content
- Building a layered AI toolkit: which tool for which task, tying back to
  sessions 1–4
- AI for testing, documentation, and code review/refactoring as a quick recap
- AI in the job market: what employers expect, talking about AI skills on a resume
- Ethics and academic integrity — recap, tie back to why Track J is a distinct game
  from the OOSD assignment, not a clone of it

**Demo**
- Quick vibe-coding comparison: prompt Bolt.new/Lovable to build something in one
  shot, compare the generated code's structure/quality against the hand-guided
  Track J/W projects from sessions 2–4
- Then: finish/polish the demo project live using the full toolkit — generate
  JUnit 5 tests + Javadoc and refactor a rough spot (Track J), generate Vitest
  tests + README and refactor a rough spot (Track W). This session is framed
  explicitly as a **capstone/demo session** — less new conceptual content, more
  "watch the whole workflow end-to-end and finish the thing."

**Showcase (last ~15–20 min)**
Volunteers demo what they built across the 5 sessions. Group discussion on responsible
AI use at uni and at work.

---

## Claude Code command/feature coverage by session

Reference for slide-writing — what to teach explicitly vs. mention in passing.
**Verify anything marked (unverified) against the live `/help` output and
`code.claude.com/docs` shortly before each session** — the command surface
evolves and this list was compiled mid-2026; don't put an unverified command
on a slide.

**Session 2 — teach explicitly:**
`CLAUDE.md`, permission modes + `Shift+Tab`, plan mode, `/init`, `/clear`,
`/compact`, `/model`, `/permissions`, `Esc` / double-`Esc` rewind, `@` file
mentions, `!` shell mode, resuming a session.

**Session 3 — teach explicitly:**
Subagents (concept + when to delegate), Skills (concept + using existing ones,
e.g. a code-review skill), MCP servers (concept, remote vs. local, connecting
one), `/agents`, `/mcp`.
*Mention briefly:* hooks (full treatment deferred to session 4).

**Session 4 — teach explicitly:**
Building a minimal custom MCP server, context-budgeting practices for large
repos, cross-repo code search via MCP. *Teach:* hooks, as the "automation
without reasoning" contrast to skills/MCP.
*Mention only:* settings.json / org-level permission policies, plugins
(bundling skills+hooks+MCP+subagents for distribution).

**Worth a brief mention somewhere in 2–4, not a deep dive:**
`/cost`, `/doctor`, `/bug`, `/export`, `/add-dir`, multi-model selection
rationale (when Opus/Haiku vs. default), extended-thinking/effort-level
controls (unverified exact command name — confirm live), background/detached
sessions (unverified exact command name — confirm live).

**Niche, name-drop at most:**
Vim mode, remote control from a browser, cloud-hosted sessions, voice
dictation-type features (unverified — confirm these exist before mentioning).

---

## Open items for next pass
- [ ] Confirm exact feature list per session for Track J Tank Skirmish demo (avoid scope creep)
- [ ] Confirm exact feature list per session for Track W React demo
- [ ] Verify the "worth a brief mention" and "niche" command list above against
      live `/help` output before finalizing slides — several entries came from
      web research on documentation, not direct verification, and Claude Code's
      command surface changes over time
- [ ] Decide whether the custom MCP server in Session 4 is built fully live or
      extended from a prepared starting point (see scoping note in Session 4)
- [ ] Decide whether to show the Lucid MCP demo and the GitHub PAT/OAuth
      troubleshooting live or via prepared screenshots, given both took a few
      rounds of iteration in testing
- [ ] `docs/course-structure.html` is now stale — it still reflects the old
      "Campus Marketplace" project and the pre-v6 5-session breakdown. Needs a
      rewrite (or explicit retirement) once this outline is finalized.
- [ ] Draft slides/scripts for Sessions 2–5 (Session 1 script already exists in `slides/`)
