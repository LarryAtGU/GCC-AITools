# Session 2: Claude Code Fundamentals — Speaker Transcript

**Course:** AI-Powered Development for Griffith Coding Club (GCC) 2026
**Session:** 2 of 5
**Duration:** ~60 minutes
**Presenter:** Dr Larry Wen

**Note on this deck:** built on the same template as Session 1 (same theme/layouts). Screenshot slides (9–10, 11–12, 15–16, 20–21, 26, 28) are empty picture placeholders — capture your own screenshots as you present or rehearse, same workflow as Session 1. Setup slides (8–11) assume students already have Node.js from Session 1's React-track setup; Java-track-only students installing Claude Code for the first time will need it too — worth a callout live.

---

## Slide 1 — Title Slide

**AI-Powered Development for Griffith Coding Club (GCC) 2026 — Session 2: Claude Code Fundamentals**

> Welcome back. Last time, we ended on a cliffhanger — you watched Claude Code pause and ask questions before touching the Tank class, instead of just guessing and editing like Copilot did. Today we unpack exactly why it does that, and you'll get it running on your own machine for the first time.
>
> This is session two of three dedicated entirely to Claude Code — that's how much depth is here compared to the tools we covered last time. By the end of today, you'll be able to start a session, understand the safety controls, give it persistent project context, and run a real plan-then-execute workflow on your own Tank Skirmish or React project.

---

## Slide 2 — Session 2 Overview

> Here's the shape of today. First, we'll properly define what "agentic" means — not as a buzzword, but as a concrete loop: gather, act, verify, iterate. Then we'll get Claude Code installed and running for everyone, and cover the safety controls — permission modes — that let you control how much it does without asking.
>
> After that, CLAUDE.md — how you give Claude persistent memory about your project — plus a cheat-sheet of the commands and shortcuts worth knowing by heart. And we'll close with the main event: a real hands-on demo where you drive Claude Code through a full plan → execute → verify cycle on your own project, the same one from Session 1.

---

## Slide 3 — Contents (Section 1 highlighted)

> Let's start by properly defining what we're working with.

---

## Slide 4 — What Is Agentic Coding?

> Quick recap from last session: when I asked Claude Code to update the Tank class, it didn't just start editing. It asked clarifying questions first. That's the behaviour we're explaining today.
>
> "Agentic" means the tool plans, executes, and iterates on its own — it's not just predicting the next line like Copilot's inline completions. Two things make this possible: it reads your codebase itself, using its own tools, rather than requiring you to paste context in like we did with ChatGPT in Session 1. And it verifies its own work — it doesn't just claim something is done, it runs your tests or your build to check.

---

## Slide 5 — The Agentic Loop: Gather → Act → Verify → Iterate

> Here's the loop in full. Gather: it reads files, searches your codebase with grep and glob, and builds its own understanding of what's there — nobody spoon-feeds it context. Act: it proposes and makes changes — edits files, creates new ones, runs commands. Verify: it runs your tests or build and checks whether what it did actually worked. Iterate: if something's wrong, it fixes it and loops back, rather than stopping at the first attempt.
>
> This loop is exactly why the Session 1 demo looked so different from a completion tool. Copilot never left the "act" step — it just guessed and dropped code in. Claude Code went all the way around the loop before it even started acting.

---

## Slide 6 — Built-in Tools: What Claude Code Can Do

> Underneath that loop are a handful of built-in tools. File operations — it can read, edit, and create files, but always through approval gates you control, which we'll get to in a minute. Search — Glob finds files by pattern, Grep searches file contents, so it can navigate a codebase the way you would. Execution — it can run Bash commands, git, package managers, test runners. And Web — it can search the web or fetch documentation when it needs to.
>
> Every step of the loop on the last slide is powered by some combination of these. Gather uses search and file reads; act uses file edits and execution; verify uses execution again, this time running your tests.

---

## Slide 7 — Contents (Section 2 highlighted)

> Enough theory — let's get it running on your machine.

---

## Slide 8 — Setup: Install Claude Code CLI

> Claude Code needs Node.js 18 or later. If you did the React track setup in Session 1, you already have this — check with `node -v`. If you're Java-only and skipped that step, go back and install Node.js now, since Claude Code needs it regardless of which track you're on.
>
> To install: run `npm install -g @anthropic-ai/claude-code@latest` in your terminal. If you'd rather not use npm, there's a native installer — `curl -fsSL https://claude.ai/install.sh | bash`. Either way, verify it worked with `claude --version`.

## Slide 9 — Install Claude Code — Screenshot

> *(Screenshot: the install command and `claude --version` output, captured live.)*

---

## Slide 10 — Setup: Sign In to Claude Code

> Once it's installed, run `claude` in a terminal. The first time, it opens your browser and asks you to sign in — use the Claude account tied to whatever subscription or free tier you're on. If browser sign-in doesn't work — this happens sometimes on remote machines or WSL — there's a fallback: set an `ANTHROPIC_API_KEY` environment variable with a key from console.anthropic.com instead.
>
> Once you're signed in, you land directly in an interactive session, ready to type a prompt.

## Slide 11 — Sign In — Screenshot

> *(Screenshot: the browser sign-in flow and the interactive prompt after login, captured live.)*

---

## Slide 12 — Starting Your First Session

> Two ways to start. Interactive: just type `claude` — it opens a conversation in whatever folder you're in. One-off: `claude "task description"` — it runs that specific task and returns, without staying open. We'll mostly use interactive mode today.
>
> Notice: the moment you start `claude` in a project folder, it's already looking at that folder. That's the "gather" step from the loop happening automatically, before you've even typed a prompt.

---

## Slide 13 — Permission Modes: The Safety Dial

> This is the safety control I want you to genuinely understand, not just skim past. Default mode: Claude asks before every single file edit or command — maximum caution, maximum interruptions. Accept Edits mode: it auto-approves file edits and safe filesystem commands, but still asks before anything that reaches outside your project — like an external network call. Plan Mode: fully read-only — it can explore and think, but it proposes a plan and waits for you before touching anything at all.
>
> You cycle between these three with Shift+Tab. There's no one right mode — you'll pick different ones depending on how much you trust the task and how much you want to review before it acts.

---

## Slide 14 — Try It: Cycle Permission Modes

> Let's try it. Start `claude` in your project — Tank Skirmish or the React demo, whichever track you're on. Press Shift+Tab a few times and watch the mode indicator at the bottom change between the three modes.
>
> Then land on Plan Mode specifically, and ask it a question about your own codebase — something like "how does the collision detection work right now?" Watch that it explores and answers, but genuinely doesn't touch anything.

## Slide 15 — Screenshot: Permission Modes in Action

> *(Screenshot: the mode indicator cycling via Shift+Tab, captured live.)*

---

## Slide 16 — Session Management: Resume, Rewind, Interrupt

> A few more controls worth knowing. Esc interrupts Claude mid-turn — if it's heading somewhere you don't want, hit Esc and it stops, keeping whatever it's already done. Double-Esc goes further — it rewinds to a checkpoint, undoing both the code changes and the conversation together, genuinely useful if a change went sideways.
>
> Outside the interactive session, `--continue` or `--resume` on the command line reopens a previous conversation exactly where you left it. Inside a session, `/clear` starts completely fresh, and `/compact` summarizes the conversation so far to free up context space without losing the thread entirely.

---

## Slide 17 — Contents (Section 3 highlighted)

> Now let's talk about giving Claude persistent memory about your specific project, and the commands you'll reach for constantly.

---

## Slide 18 — CLAUDE.md: Giving Claude Persistent Context

> CLAUDE.md is a plain file that Claude reads automatically at the start of every session in a project — you don't have to re-explain your project every time you open a new conversation.
>
> What goes in it: coding conventions — for example "always use pnpm, not npm" if that's a rule in your project. Build and test commands, so it doesn't have to guess how to run your tests. Your project structure, so it knows where things live. And "never do X" rules — guardrails for things you specifically don't want it touching.
>
> Keep it short. A few hundred lines at most — this isn't documentation, it's a quick-reference for the agent.

---

## Slide 19 — Try It: Generate CLAUDE.md with /init

> In your Tank Skirmish or React demo project, run `claude`, then type `/init`. Claude reads through your project and drafts a CLAUDE.md for you automatically, based on what it finds.
>
> Don't just accept it blindly — review what it wrote, fix anything that's wrong or missing, and then treat it like any other file in your project: commit it to git.

## Slide 20 — Screenshot: CLAUDE.md Generated

> *(Screenshot: the generated CLAUDE.md file, captured live.)*

---

## Slide 21 — Core Commands Cheat-Sheet

> A quick reference of the commands worth knowing by heart. `/init` generates that starter CLAUDE.md we just made. `/clear` starts a fresh session when the current one has drifted too far off-topic. `/compact` summarizes the conversation to free up context space, useful in a long session. `/model` switches between models — Sonnet, Opus, Haiku — depending on how much reasoning power a task needs. And `/permissions` lets you configure what Claude can do without asking, beyond the three quick modes from Shift+Tab.

---

## Slide 22 — Everyday Shortcuts

> A few more that speed up daily use. `@` gives you file-path autocomplete, so instead of describing a file in words you can point straight at it. `!` runs a shell command directly and Claude sees the result — handy for quickly checking something without breaking your flow. And you can paste a screenshot straight into the conversation as context — an error dialog, a UI bug, a design mock, whatever's relevant.
>
> All of these exist for the same reason: getting Claude the exact context it needs, faster.

---

## Slide 23 — Contents (Section 4 highlighted)

> Time for the main event — let's actually drive the full loop on your own project.

---

## Slide 24 — Demo Overview: Plan → Execute → Verify

> Same track projects as Session 1. Java track: we're adding wall collision detection and a `Bullet` class with basic firing and cooldown logic to Tank Skirmish. React track: scaffolding a new component or page — a filter panel, for example — in the demo app.
>
> The structure: we start in Plan Mode, review exactly what Claude proposes before anything happens, then switch out of Plan Mode and let it execute and verify the work itself. This is the full loop from earlier, end to end, on a real feature.

---

## Slide 25 — Try It: Plan Mode for the Real Feature

> Start `claude` in your project and switch to Plan Mode with Shift+Tab. Java track: ask it to add wall collision detection and a `Bullet` class with firing and cooldown logic. React track: ask it to scaffold a new filter panel component.
>
> Take your time reading the plan it comes back with before doing anything else — this is the point of Plan Mode. What files does it say it'll touch? Does the approach make sense to you?

## Slide 26 — Screenshot: The Plan

> *(Screenshot placeholders — top for Java's proposed plan for collision detection + the Bullet class, bottom for React's proposed plan for the filter panel.)*

---

## Slide 27 — Try It: Let Claude Code Execute

> Once you're happy with the plan, exit Plan Mode and accept — let it actually make the changes. Watch what happens next: it runs your tests or build itself, and if something's broken, it fixes it without you having to point it out.
>
> This is the complete loop: gather already happened while it was building the plan, now you're watching act, verify, and iterate happen live.

## Slide 28 — Screenshot: After Execution & Tests

> *(Screenshot placeholders — top for Java's implemented feature and passing tests, bottom for React's implemented filter panel running.)*

---

## Slide 29 — Comparison & Discussion

> Let's compare this to Session 1. Copilot's inline suggestions edited immediately, no review step. Claude Code planned first, and you got to read and approve before anything changed.
>
> Discussion for the room: when is Plan Mode worth the extra step, and when would you skip straight to Accept Edits mode? What did Claude Code verify on its own just now that you would otherwise have checked manually? And looking at your own assignment projects — what would you actually want written into a CLAUDE.md for them?
>
> _[Take a few minutes of group discussion here.]_

---

## Slide 30 — Questions

> That's the content for today. Questions on anything — installation, permission modes, CLAUDE.md, the demo, or anything else?
>
> _[Take questions from the audience — approximately 5 minutes]_

---

## Slide 31 — Thank You

> Thanks everyone. Today you went from watching Claude Code from the sidelines to actually running it yourselves — installed, signed in, understanding the safety dial, and driving a full plan-execute-verify cycle on a real feature.
>
> Next time, Session 3 goes further into advanced Claude Code: subagents for delegating work without cluttering your main conversation, Skills for reusable workflows, and consuming MCP servers built by others — including the GitHub MCP connection we'll actually use for a real task. Bring the CLAUDE.md you generated today; we'll build on it.
>
> Questions between now and then — GCC Discord or my office hours. See you in Session 3!
