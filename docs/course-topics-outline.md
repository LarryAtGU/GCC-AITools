# AI-Powered Development — GCC 2026 T2
## Course Topic Outline (v5 — redesign draft)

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
5. Overall 5-session arc: **Explore → IDE tools → Agentic/MCP → Vibe coding →
   Full workflow & showcase.**

---

## Session 1 — The AI Coding Landscape
*Foundations: how these tools actually work, and the honest tradeoffs*

**Main topics**
- How AI coding tools work: LLMs, tokens, context windows (plain-language, not math)
- The three tool categories: IDE assistants, agentic CLI tools, browser-based builders
- What's free for students (Copilot Free, Cursor student verification, Claude/ChatGPT free tiers)
- When AI helps vs. hurts: hallucinations, over-reliance, academic integrity, security

**Demo**
Solve one small class/component three ways — manual / Copilot completions / chat.
Introduces both demo projects that the rest of the course builds on:
- Track J: a `Tank` class in IntelliJ (position, direction, health fields; constructor;
  `move()` stub) — the base class the Tank Skirmish game grows from
- Track W: a `ScoreBadge` React component in VSCode (props, conditional rendering)

---

## Session 2 — AI in the Editor: IntelliJ & VSCode
*Going deep on the IDE assistants students will actually use daily*

**Main topics**
- GitHub Copilot: tab completions, chat, slash commands, agent mode
- Cursor: Composer (multi-file edits), Cmd/Ctrl+K inline edits; IntelliJ AI Assistant as
  the IntelliJ-native alternative
- Prompt engineering for code: specificity, providing context, iterating
- Reading and critically reviewing AI-generated code (not just accepting it)

**Demo**
- Track J (IntelliJ): add wall collision detection and a `Bullet` class with basic
  firing/cooldown logic to the Tank Skirmish demo, using completions + chat
- Track W (VSCode): add a new component/page to the React demo app the same way
  (e.g. a filter panel or a settings page)

---

## Session 3 — Agentic AI & MCP
*From "suggests a line" to "plans and executes a task"*

**Main topics**
- What "agentic coding" means: plan → execute → iterate autonomously
- Claude Code walkthrough: reading a whole codebase, CLAUDE.md, multi-file changes,
  running tests itself
- MCP (Model Context Protocol): what it is, why it matters, live demo connecting a
  server (e.g. filesystem/GitHub)

**Demo**
- Track J: agentically implement a simple `EnemyTank` subclass with basic movement AI,
  a scoring system, and level progression (more enemies per level), with generated
  JUnit tests for collision detection
- Track W: agentically scaffold a multi-file feature (e.g. a settings page with
  persisted state via localStorage) in the React demo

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

## Session 4 — Vibe Coding & Rapid Prototyping
*Browser-based builders, and knowing when NOT to use them*

**Main topics**
- What "vibe coding" is: Bolt.new, Lovable, v0 — describe an app, get a working prototype
- Strengths (speed, MVPs, hackathons) vs. limits (structure, maintainability, correctness)
- Prototype vs. production: when vibe coding is enough, when it isn't

**Demo**
Prompt Bolt.new/Lovable to build something in one shot, compare the generated code's
structure/quality against the hand-guided Track J/W projects from Sessions 2–3 —
grounds the discussion in code students already understand.

---

## Session 5 — Full AI-Assisted Workflow, Career & Showcase
*Testing, docs, review, and putting it in perspective*

**Main topics**
- Building a layered AI toolkit: which tool for which task
- AI for testing, documentation, and code review/refactoring
- AI in the job market: what employers expect, talking about AI skills on a resume
- Ethics and academic integrity — recap, tie back to why Track J is a distinct game
  from the OOSD assignment, not a clone of it

**Demo**
- Track J: generate JUnit 5 tests + Javadoc, refactor a rough spot in the Tank
  Skirmish demo (e.g. extract bullet-movement logic out of the game loop)
- Track W: generate Vitest tests + README, refactor a rough spot in the React demo

**Showcase (last ~15–20 min)**
Volunteers demo what they built across the 5 sessions. Group discussion on responsible
AI use at uni and at work.

---

## Open items for next pass
- [ ] Confirm exact feature list per session for Track J Tank Skirmish demo (avoid scope creep)
- [ ] Confirm exact feature list per session for Track W React demo
- [ ] Decide whether Session 4's vibe-coding demo should be track-split or shared
- [ ] Decide whether to show the Lucid MCP demo live or via prepared screenshots,
      given layout iteration took several rounds in testing
- [ ] Draft slides/scripts for Sessions 2–5 (Session 1 script already exists in `slides/`)
