# Session 1: The AI Coding Landscape & Baseline Tools — Speaker Transcript

**Course:** AI-Powered Development for Griffith Coding Club (GCC) 2026
**Session:** 1 of 5
**Duration:** ~60 minutes
**Presenter:** Dr Larry Wen

**Note on this version:** the demo is woven into the flow, not a separate block — each "Try It" moment sits immediately after the category slide it belongs to, and the IntelliJ/Copilot and Claude Code walkthroughs (Slides 13–18, 20–21) use real screenshots you captured live. Setup instructions (Slides 25–40) are a contiguous walkthrough since they don't map to a single category — each tool gets an instruction slide followed by a slide with the link and a screenshot.

---

## Slide 1 — Title Slide

**AI-Powered Development for Griffith Coding Club (GCC) 2026**

> Welcome everyone to the first session of our AI-Powered Development series here at GCC. Over the next five sessions, we're going to explore the AI tools that are genuinely changing how software gets built — not just in theory, but tools you can start using today on your assignments, your side projects, and eventually in your careers.
>
> My name is Dr Larry Wen, and I teach MAD — Mobile App Development — and OOSD — Object Oriented Software Development — here at Griffith. So I'll be bringing a perspective from both React and Java worlds, and later in the course you'll actually get to choose which track you want to follow when we build a real project together.
>
> Before we jump in, a quick note: you don't need any prior AI tool experience for this session. If you've used ChatGPT to help with an assignment, great — that counts. If you haven't, that's completely fine too. We're starting from the ground up.

---

## Slide 2 — Session 1 Overview

> Here's what we're covering in this first hour. We'll start by understanding how AI coding tools actually work under the hood — what's an LLM, what are tokens, what's a context window. These concepts will help you understand why some tools give great results and others don't.
>
> Then we'll walk through the four categories of AI coding tools available today — and this time, we're not just going to talk about each one, we're going to try it right there on the spot. Starting with the one you've probably already used without thinking of it as a "coding tool": pasting questions directly into a chat window like ChatGPT or Claude.ai. From there, IDE assistants like Copilot and Cursor, terminal-based agentic tools like Claude Code, and browser-based builders like Bolt.new.
>
> We'll cover what's free for students — spoiler: you can do this entire course without paying for a single subscription. There's a full setup walkthrough later in this deck with links and real screenshots, so you can follow along at your own pace even after the session.
>
> And we'll have an honest conversation about when AI helps your coding and when it actually hurts — including academic integrity, which I know is on everyone's mind.
>
> So keep an eye out — every time we introduce a new category of tool, we'll immediately try it on the same small task, so you see the difference for yourselves in the moment, not in a recap at the end.

---

## Slide 3 — Contents (Section 1 highlighted)

> Let's start with the fundamentals. To use AI coding tools effectively, you need to understand what's happening behind the scenes. Don't worry — we're keeping this conceptual, not mathematical.

---

## Slide 4 — What is an LLM?

> LLM stands for Large Language Model. This is the engine behind every AI coding tool you'll use in this course.
>
> So what is it? At its core, an LLM is a neural network that's been trained on massive amounts of text and code — we're talking billions of lines of code from GitHub, documentation, Stack Overflow, books, and more. Through this training, it learns patterns in how code and language work.
>
> The key thing to understand is how it generates output: it predicts the most likely next token. Given everything it's seen so far — your prompt, your code — it says "what word or symbol is most likely to come next?" and then it repeats that process, one token at a time.
>
> This is a crucial distinction: an LLM is not a database. It doesn't look up answers. It generates them. That's why it can write code it's never seen before, but it's also why it sometimes generates code that looks perfectly reasonable but is completely wrong. We'll talk more about that later.
>
> You've probably already used some of these. ChatGPT is powered by OpenAI's GPT-4o model. Claude is made by Anthropic. Gemini is Google's offering. They're all LLMs, just trained differently and with different strengths.

---

## Slide 5 — Context Windows & Tokens

> Now let's talk about tokens and context windows, because these concepts explain a lot about why AI tools behave the way they do.
>
> A token is the basic unit that an LLM works with. It's not exactly a word — it's more like a chunk of text. Simple words like "function" are typically one token. Longer or compound words like "setTimeout" get broken into multiple tokens — in this case, "set", "Timeout" — so that's two tokens. Symbols, punctuation, spaces — they're all tokens too.
>
> Why does this matter? Because of the context window. Think of the context window as the AI's working memory — it's everything the model can "see" at once. This includes your prompt, any code you've shared, the conversation history, and the AI's own response as it's being generated. It all has to fit inside this window.
>
> Different models have different window sizes. GPT-4o gives you roughly 128,000 tokens. Claude gives you about 200,000 tokens. To put that in perspective, 200K tokens is roughly a 500-page book worth of text.
>
> Here's the practical takeaway: a bigger context window means the AI can see more of your code at once, which means it gives better results. This is why some tools are better at working with large codebases than others — they're better at filling that context window with the right information. Hold onto that idea — it comes back in a big way when we look at how Claude Code handles large, real-world codebases later in the course.

---

## Slide 6 — How AI Coding Tools Use LLMs

> So now you understand what an LLM is and what tokens and context windows are. Let's put it together and see how AI coding tools actually use these models.
>
> The basic flow is: your code plus your prompt go into the context window. The LLM processes all of that and generates a completion — that might be a code suggestion, an explanation, a bug fix, a whole new file. Then the tool takes that output and applies it — maybe it appears as an inline suggestion in your editor, maybe it shows up as a diff, maybe it creates a whole new file.
>
> Here's the key insight I want you to take away from this section: better context equals better results. If the AI can see your whole project structure, your types, your tests, your documentation — it's going to give you much better code than if it can only see the one file you have open.
>
> And this is exactly why different tools give you different results even though they might be using the same underlying LLM. The tools differ in how they gather and provide context. If you paste something into a chat window, you decide what it sees. Copilot sees your current file and maybe a few open tabs. Cursor can index your entire project. Claude Code can read every file in your repository itself. That difference in context is what makes the real difference in output quality — and it's exactly the four categories we're about to walk through, live, one at a time.

---

## Slide 7 — Contents (Section 2 highlighted)

> Now that you understand how these tools work under the hood, let's look at the four main categories of AI coding tools you can use today. For each one, we'll try it immediately rather than saving all the hands-on work for later.

---

## Slide 8 — Category 1: Direct Chat LLMs

> Let's start with the one nearly everyone in this room has already used, even if you didn't think of it as a "coding tool" — just opening ChatGPT, Claude.ai, or Gemini in a browser tab and typing a question or pasting in some code.
>
> This is the simplest possible way to use AI for coding, and it's worth naming explicitly as its own category, because it's the baseline everything else in this course improves on. You copy in your code or your error message, you get a reply, you copy the answer back into your editor yourself.
>
> The key limitation: it has no access to your files. It only ever sees what you paste in. That means you — the human — are doing all the context-gathering. For a quick isolated question, that's totally fine. But the moment a task spans multiple files, or needs to actually run something to check if it worked, this approach starts to break down fast. That's the gap every other category in this session, and this whole course, exists to close.
>
> Let's not just talk about it — let's try it right now.

---

## Slide 9 — Try It: Direct Chat LLM

> Open ChatGPT, Claude.ai, or Gemini — whichever you like, no install needed. The prompt to use is exactly this: "Write a JavaScript function that generates the first 100 prime numbers." Type it in, and copy the answer back out yourself — remember, the tool never touches your files, you're doing all the context-gathering and all the transferring.
>
> Watch for: did it explain its approach? Did you need to ask a follow-up to fix or clarify anything?

## Slide 10 — Chat LLM Prompt & Answer

> *(Screenshot: the prompt and the model's response, captured live.)*

---

## Slide 11 — Category 2: IDE Assistants

> The second category is IDE assistants — AI that lives right inside your code editor. These are probably the tools you'll use most often in your daily coding.
>
> The two main ones are GitHub Copilot and Cursor. Copilot is an extension that works inside VS Code and other editors. It gives you tab completions — as you type, it suggests the next line or block of code. It also has a chat sidebar where you can ask questions about your code, and a newer "agent mode" where it can make more complex changes.
>
> Cursor is actually a fork of VS Code — so it looks and feels almost identical — but it has AI built in much more deeply. Its standout feature is Composer, which lets you describe a change in natural language and it edits multiple files at once. You can also use Cmd+K — or Ctrl+K on Windows — to do quick inline edits on selected code.
>
> How do they work? They see your current file and your open tabs as context, and they use that to suggest code as you type or to answer questions in the chat sidebar — already a step up from the chat-window approach, because the tool is pulling in some of that context for you automatically. Let's see it in action — and since we've got both an IntelliJ track and a VS Code track in the room, we're going to walk through Copilot in both.

---

## Slide 12 — Try It: Copilot + Cursor (IDE Tools)

> Now the same idea, but in the editor. If you're on the Java track, in IntelliJ, start typing the `Tank` class — position, direction, and health fields, a constructor, and a `move()` stub — and watch Copilot suggest the rest inline, accepting with Tab.
>
> If you're on the React track, in VS Code, do the same with the `ScoreBadge` component — props and conditional rendering — watching Copilot's inline suggestions, then trying Cursor Composer.
>
> I'm going to show you the VS Code side first with Copilot Chat, then walk through the full Copilot setup and usage in IntelliJ step by step, since that one has a few more moving parts.

## Slide 13 — Add GitHub Copilot Chat in VSCode

> *(Screenshots: Copilot Chat in VS Code, captured live.)* Here's Copilot Chat running in VS Code on the React side — notice how it can see the file you're in and respond directly in the sidebar.

---

## Slide 14 — Install GitHub Copilot in IntelliJ

> Now let's set this up properly in IntelliJ for the Java track, since it's a slightly different flow than VS Code's Extensions panel. Go to Preferences, then Plugins, and search for "GitHub Copilot." Click Install.

## Slide 15 — Install GitHub Copilot (II)

> Once it's installed, click OK, then close and restart IntelliJ — the plugin needs a restart to activate.

---

## Slide 16 — Sign In

> After restarting, look at the Copilot icon — it'll show that you're not signed in yet. Click it to open the menu and choose to sign in. IntelliJ will take you through GitHub's device authorization flow in your browser. Once you're signed in, the icon changes to a green checkmark — that's your confirmation it's working.

---

## Slide 17 — Use Copilot (I)

> To actually use it, click the lightbulb icon that appears near your code — that opens a menu, and from there you select "Open GitHub Copilot Inline Chat."

## Slide 18 — Use Copilot (II)

> From the inline chat, type a prompt — in our case, "please update the Tank class for a game of Tank Fight." Copilot shows you its suggested code changes, and you get the choice to Keep All or Undo All. This is the same accept-or-reject control you have with inline completions, just applied to a bigger multi-line suggestion.
>
> That's Copilot working in both VS Code and IntelliJ. Now let's look at the next category up.

---

## Slide 19 — Category 3: Agentic CLI Tools

> The third category is what we call agentic CLI tools — AI that runs in your terminal and can act autonomously across your entire codebase.
>
> The word "agentic" is important here. These tools don't just suggest code — they plan, execute, and iterate. You give them a task like "add user authentication to this Express app" and they'll figure out which files to create, which files to modify, write the code, and even run your tests to check if it works.
>
> The main one we'll use in this course is Claude Code, made by Anthropic. You run it from your terminal, point it at a project, and it can read and understand your entire codebase. Other options include Aider and OpenAI's Codex CLI, which work similarly.
>
> How are these different from IDE assistants? The big difference is scope. IDE assistants work at the file level — they see what's open in your editor. Agentic tools work at the project level — they can create, edit, and delete multiple files, run commands, execute tests, and iterate on their own output. That makes them much more powerful for large changes like adding a new feature or doing a big refactor.
>
> I want to flag something on this slide directly: this is the tool we're going to spend Sessions 2 through 4 on — three full sessions, more than any other tool in this course. Chat windows and IDE completions are useful, and you'll keep using them, but they have a ceiling you can hit on your own. Claude Code is where the real depth is, and it's genuinely relevant to how software gets built in industry. Let's get your first look at it right now, inside IntelliJ.

---

## Slide 20 — Open Claude Code in IntelliJ

> Here's how you get to it: open the terminal panel in IntelliJ, select Claude Code, and type your prompt — same `Tank` class task as before.

## Slide 21 — Claude Code Reaction

> Now look closely at what happens next — and this is the whole point of today's glimpse. Claude Code doesn't immediately try to modify the class. Instead, it asks questions to understand your intent first. Check the image — you can see it's gathering more information before it touches any code, rather than guessing and editing straight away like Copilot's inline suggestion did.
>
> That's a genuinely different behaviour from everything else we've tried today, and it's exactly why Claude Code gets three full sessions later in this course rather than five minutes here. Keep that reaction in mind — Session 2 unpacks exactly why it works this way.

---

## Slide 22 — Category 4: Browser-Based Builders

> The fourth category is browser-based builders. These are tools where you describe an app in plain English and get a working prototype back — sometimes in under a minute. We won't try this one live today — it gets its own full session later — but let's cover what it is.
>
> Bolt.new is probably the most popular right now. You type something like "build me a to-do app with React and a dark theme" and it generates a full-stack application, deploys it, and gives you a live URL. Lovable is similar but puts more emphasis on making the UI look polished. Replit is a cloud IDE — so you code in the browser — and it has an AI agent that can build alongside you. And v0 by Vercel specialises in generating React and Next.js components.
>
> You might have heard the term "vibe coding" — that's what this is. You describe the vibe of what you want, and the AI builds it. It's a term that's been floating around the developer community for the past couple of years.
>
> These tools are best for rapid prototyping, hackathons, and MVPs. Now, MVP stands for Minimum Viable Product — it's the simplest version of your app that still works and delivers value. So if you have a startup idea or a project concept, you can use these tools to build a working MVP in hours instead of weeks. The trade-off is that the code they generate isn't always production-quality — it works, but it might not be well-structured or maintainable. We'll dig into those trade-offs, and try it hands-on, in Session 5.

---

## Slide 23 — Contents (Section 3 highlighted)

> Alright, so now you've seen all four categories, and tried three of them yourselves. The obvious next question is: how much does all this cost? Good news — the answer for students is basically nothing.

---

## Slide 24 — Free AI Tools for Students

> Let me walk through what's available for free.
>
> GitHub Copilot has a free plan — no student verification needed, no credit card. You get 2,000 code completions and 50 chat requests per month. That's more than enough for a session like this and for your regular coursework.
>
> Cursor has a free "Hobby" tier with limited completions. But even better, if you verify as a university student, you get Cursor Pro free for a full year — that includes unlimited completions and 500 fast premium requests per month. I'd highly recommend signing up for this.
>
> ChatGPT has a free tier that gives you access to GPT-4o with daily usage limits. Gemini, Google's model, also has a solid free tier with daily limits. Both are great for learning and for asking questions about code concepts — this is your "Category 1" option from earlier.
>
> Claude — the AI by Anthropic — also has a free tier for chat with daily limits. Claude Code, the terminal tool we'll spend Sessions 2 through 4 on, comes with a Claude subscription — I'll be using mine for the demos in this course, but there's a free tier that's enough to get started with.
>
> And the browser-based builders — Bolt.new, Lovable, v0 — they all have free tiers with daily token caps. For Bolt.new, you get about 1 million tokens per month with a 300,000 daily limit. That's roughly 3 to 8 meaningful prompts per day — tight, but enough for a workshop session.
>
> The bottom line: no paid subscriptions are needed for this entire course. For my demos, I'll be using my own Claude subscription and ChatGPT API credits, but everything you need to follow along is available for free.

---

## Slide 25 — What You Need to Get Started

> Before our next session, there are a few things I'd like you to set up so we can hit the ground running. Rather than just tell you, the next several slides walk through each tool one at a time — a quick instruction slide, then a slide with the link and a screenshot of exactly where to click. You can follow along live, or come back to these slides later at your own pace.
>
> At a glance: a GitHub account, the GitHub Student Developer Pack, VS Code with the Copilot extension signed in, Cursor, and then track-specific tools — Node.js if you're on the React track, JDK and IntelliJ if you're on the Java track. Let's go through them.

---

## Slide 26 — Setup: GitHub Account

> First, if you don't already have one, create a GitHub account. Use your Griffith student email if you can — it makes the Student Developer Pack verification faster later. Pick a professional username; you'll be using this account throughout the course, and probably your whole career. It's completely free.

## Slide 27 — GitHub Account — Sign-Up Page

> Here's the sign-up page at github.com/signup.

---

## Slide 28 — Setup: GitHub Student Developer Pack

> Next, apply for the GitHub Student Developer Pack at education.github.com/pack, using your Griffith student email or student ID to verify. This is what unlocks Copilot Pro for free, plus a long list of other developer tools. One important heads-up: verification can take a few days, so please apply now rather than the night before Session 2.

## Slide 29 — Student Developer Pack — Application Page

> Here's the application/benefits page.

---

## Slide 30 — Setup: Node.js (React / Track W)

> If you're following the React track, you'll need Node.js — it's what runs Vite and npm for our React demos. Head to nodejs.org and grab the LTS version. Once it's installed, you can check it worked by opening a terminal and running `node -v` and `npm -v`.

## Slide 31 — Node.js — Download Page

> Here's the Node.js download page — make sure you grab the LTS button, not "Current."

---

## Slide 32 — Setup: VS Code

> Everyone should install VS Code, regardless of track — we'll use it for the Copilot demos, and it's the general editor for the React track. Head to code.visualstudio.com and download the build for your OS.

## Slide 33 — VS Code — Download Page

> Here's the download page.

---

## Slide 34 — Setup: GitHub Copilot Extension

> Once VS Code is installed, open the Extensions panel — Cmd or Ctrl+Shift+X — search for "GitHub Copilot," and install it. It'll prompt you to sign in with the GitHub account you just created. Once it's active, you'll see a small Copilot icon in the bottom status bar — that's your confirmation it's working. You've already seen what this looks like in action back in the Copilot Chat screenshots earlier in the deck.

---

## Slide 35 — Setup: Cursor

> Now download Cursor from cursor.com. Sign in once it's installed — and if your Student Developer Pack verification has gone through, apply for Cursor's Student Pro plan too, which is free for a full year with unlimited completions.

## Slide 36 — Cursor — Download Page

> Here's the Cursor download page.

---

## Slide 37 — Setup: JDK (Java / Track J)

> If you're on the Java track, you'll need a JDK. Install JDK 25 LTS from Oracle — head to oracle.com/java/technologies/downloads. It's free to use under Oracle's No-Fee Terms and Conditions. Once installed, verify it in a terminal with `java -version`.

## Slide 38 — JDK — Download Page

> Here's the Oracle Java SE downloads page — JDK 25 LTS is the one you want.

---

## Slide 39 — Setup: IntelliJ IDEA (Java / Track J)

> Finally for the Java track, install IntelliJ IDEA from jetbrains.com/idea. One important thing that's changed recently: JetBrains no longer ships separate Community and Ultimate downloads — as of the 2025.3 release, it's one installer for everyone. The old Community feature set stays free forever, no license required. The paid, formerly-Ultimate features need a subscription, and every new install gets a 30-day free trial of all of them so you can see what you'd be missing. Griffith students: don't pay for that subscription — apply at jetbrains.com/community/education and you'll get it free.

## Slide 40 — IntelliJ IDEA — Download Page

> Here's the IntelliJ IDEA download page — one download, same as I just described.

---

## Slide 41 — Contents (Section 4 highlighted)

> Now for what I think is the most important part of today's session. AI tools are powerful, but they're not magic, and using them without understanding their limitations can actually make you a worse developer. Let's talk about when AI helps and when it hurts.

---

## Slide 42 — When AI Helps

> Let's start with the positives. AI is genuinely excellent at certain types of coding tasks.
>
> First, boilerplate and repetitive code. Think about writing CRUD endpoints — that's Create, Read, Update, Delete — for a REST API. Or setting up form validation rules. Or scaffolding unit tests. This is code that follows well-known patterns, and AI can generate it faster and more consistently than you can type it. This is where AI saves you the most time.
>
> Second, learning new frameworks or languages. If you're picking up React for the first time, or you need to learn how Spring Boot works for your OOSD assignment, AI can often explain concepts faster than reading documentation. You can ask "show me how to set up React Router with three pages" and get a working example immediately, along with an explanation of how it works.
>
> Third, debugging and error explanation. We've all stared at a stack trace for 20 minutes trying to figure out what went wrong. With AI, you can paste the error message and get a plain-English explanation of what's happening and how to fix it. This alone can save you hours.
>
> And fourth, code review and refactoring. You can ask AI to review your function and suggest improvements — "make this more readable," "is there a more efficient way to do this?" — and get instant, constructive feedback.

---

## Slide 43 — When AI Hurts

> Now the flip side — and please take this seriously.
>
> Hallucinations. This is the term for when AI confidently generates code that looks perfectly correct but is actually wrong. It might call a function that doesn't exist, use an API that was deprecated two years ago, or produce code that compiles but gives the wrong output. The AI doesn't know it's wrong — it's just generating the most statistically likely next token. You must always test and verify AI-generated code. Never copy-paste and submit without understanding what it does.
>
> Over-reliance. This is the "copy-paste without understanding" trap. If you let AI write all your code without understanding what it's doing, you're not learning. And when something breaks — which it will — you won't know how to fix it. The goal is to use AI as a tool that makes you more productive, not as a replacement for your own understanding. You should be able to explain every line of code you submit, whether you wrote it or AI did.
>
> Academic integrity. This is a big one for university students. Different courses and different universities have different policies on AI-generated code. Some courses allow it with disclosure. Some courses prohibit it entirely. Know your course policy before you use AI on any assignment. When in doubt, ask your lecturer. And when AI usage is permitted, always disclose it — be transparent about which parts were AI-assisted.
>
> And finally, security risks. AI can suggest code patterns that have known vulnerabilities, or recommend outdated libraries with security issues. It doesn't necessarily know what's secure — it knows what's common. So always review AI-generated code with a security mindset, especially for anything that handles user input or sensitive data.

---

## Slide 44 — Comparison & Discussion

> Let's look back across the three approaches we tried earlier — the chat LLM, Copilot in both VS Code and IntelliJ, and that first glimpse of Claude Code. Look at speed, correctness, how much you had to fix or tweak, and — most importantly — whether you actually understood what came out.
>
> Discussion prompts for the room: Which approach would you trust for a graded assignment where you need to demonstrate understanding? Which would you reach for at a hackathon with 24 hours on the clock? And — the one I really want you to sit with — what felt different about watching Claude Code ask questions before touching your code, compared to everything else we tried today?
>
> _[Take a few minutes of group discussion here.]_

---

## Slide 45 — Questions

> That's the content for today's session. Before we wrap up, does anyone have questions? This could be about anything we covered — LLMs, the tools, academic integrity, the demos, or anything else on your mind.
>
> _[Take questions from the audience — approximately 5 minutes]_

---

## Slide 46 — Thank You

> Thank you all for coming to Session 1. Just to recap — today we covered how AI coding tools work under the hood, the four main categories of tools with a hands-on try of each, what's available for free, and the important conversation about when AI helps versus when it hurts.
>
> For next time, please make sure you've worked through the setup slides — GitHub account, Student Developer Pack, VS Code with Copilot, Cursor, and your track-specific tools. If you're on the Java track, get your JDK and IntelliJ installed too.
>
> Starting Session 2, we're spending three full sessions on Claude Code — this is the centre of gravity for the rest of the course. Session 2 is Claude Code fundamentals: how it reads and understands your codebase, `CLAUDE.md`, permission modes, and getting it to make and verify its own changes. It's going to be much more hands-on, and it builds directly on the Tank and ScoreBadge demos we started today — including that moment we just saw where Claude Code asked questions before touching the code.
>
> If you have any questions between sessions, feel free to reach out through the GCC Discord or come find me during office hours. See you next time!
