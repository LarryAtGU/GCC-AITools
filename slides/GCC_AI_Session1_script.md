# Session 1: The AI Coding Landscape — Speaker Transcript

**Course:** AI-Powered Development for Griffith Coding Club (GCC) 2026
**Session:** 1 of 5
**Duration:** ~60 minutes
**Presenter:** Dr Larry Wen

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
> Then we'll survey the three main categories of AI coding tools available today — IDE assistants like Copilot and Cursor, terminal-based agentic tools like Claude Code, and browser-based builders like Bolt.new that let you describe an app and get a working prototype.
>
> We'll cover what's free for students — spoiler: you can do this entire course without paying for a single subscription.
>
> And we'll have an honest conversation about when AI helps your coding and when it actually hurts — including academic integrity, which I know is on everyone's mind.
>
> At the end, we'll do a live demo where we solve the same coding problem three different ways, so you can see the difference for yourselves.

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
> Here's the practical takeaway: a bigger context window means the AI can see more of your code at once, which means it gives better results. This is why some tools are better at working with large codebases than others — they're better at filling that context window with the right information.

---

## Slide 6 — How AI Coding Tools Use LLMs

> So now you understand what an LLM is and what tokens and context windows are. Let's put it together and see how AI coding tools actually use these models.
>
> The basic flow is: your code plus your prompt go into the context window. The LLM processes all of that and generates a completion — that might be a code suggestion, an explanation, a bug fix, a whole new file. Then the tool takes that output and applies it — maybe it appears as an inline suggestion in your editor, maybe it shows up as a diff, maybe it creates a whole new file.
>
> Here's the key insight I want you to take away from this section: better context equals better results. If the AI can see your whole project structure, your types, your tests, your documentation — it's going to give you much better code than if it can only see the one file you have open.
>
> And this is exactly why different tools give you different results even though they might be using the same underlying LLM. The tools differ in how they gather and provide context. Copilot sees your current file and maybe a few open tabs. Cursor can index your entire project. Claude Code can read every file in your repository. That difference in context is what makes the real difference in output quality.

---

## Slide 7 — Contents (Section 2 highlighted)

> Now that you understand how these tools work under the hood, let's look at the three main categories of AI coding tools you can use today.

---

## Slide 8 — Category 1: IDE Assistants

> The first category is IDE assistants — AI that lives right inside your code editor. These are probably the tools you'll use most often in your daily coding.
>
> The two main ones are GitHub Copilot and Cursor. Copilot is an extension that works inside VS Code and other editors. It gives you tab completions — as you type, it suggests the next line or block of code. It also has a chat sidebar where you can ask questions about your code, and a newer "agent mode" where it can make more complex changes.
>
> Cursor is actually a fork of VS Code — so it looks and feels almost identical — but it has AI built in much more deeply. Its standout feature is Composer, which lets you describe a change in natural language and it edits multiple files at once. You can also use Cmd+K — or Ctrl+K on Windows — to do quick inline edits on selected code.
>
> How do they work? They see your current file and your open tabs as context, and they use that to suggest code as you type or to answer questions in the chat sidebar.

---

## Slide 9 — Category 2: Agentic CLI Tools

> The second category is what we call agentic CLI tools — AI that runs in your terminal and can act autonomously across your entire codebase.
>
> The word "agentic" is important here. These tools don't just suggest code — they plan, execute, and iterate. You give them a task like "add user authentication to this Express app" and they'll figure out which files to create, which files to modify, write the code, and even run your tests to check if it works.
>
> The main one we'll use in this course is Claude Code, made by Anthropic. You run it from your terminal, point it at a project, and it can read and understand your entire codebase. Other options include Aider and OpenAI's Codex CLI, which work similarly.
>
> How are these different from IDE assistants? The big difference is scope. IDE assistants work at the file level — they see what's open in your editor. Agentic tools work at the project level — they can create, edit, and delete multiple files, run commands, execute tests, and iterate on their own output. That makes them much more powerful for large changes like adding a new feature or doing a big refactor.

---

## Slide 10 — Category 3: Browser-Based Builders

> The third category is browser-based builders. These are tools where you describe an app in plain English and get a working prototype back — sometimes in under a minute.
>
> Bolt.new is probably the most popular right now. You type something like "build me a to-do app with React and a dark theme" and it generates a full-stack application, deploys it, and gives you a live URL. Lovable is similar but puts more emphasis on making the UI look polished. Replit is a cloud IDE — so you code in the browser — and it has an AI agent that can build alongside you. And v0 by Vercel specialises in generating React and Next.js components.
>
> You might have heard the term "vibe coding" — that's what this is. You describe the vibe of what you want, and the AI builds it. It's a term that's been floating around the developer community for the past year or so.
>
> These tools are best for rapid prototyping, hackathons, and MVPs. Now, MVP stands for Minimum Viable Product — it's the simplest version of your app that still works and delivers value. So if you have a startup idea or a project concept, you can use these tools to build a working MVP in hours instead of weeks. The trade-off is that the code they generate isn't always production-quality — it works, but it might not be well-structured or maintainable. We'll dig into those trade-offs in Session 4.

---

## Slide 11 — Contents (Section 3 highlighted)

> Alright, so now you know the three categories. The obvious next question is: how much does all this cost? Good news — the answer for students is basically nothing.

---

## Slide 12 — Free AI Tools for Students

> Let me walk through what's available for free.
>
> GitHub Copilot has a free plan — no student verification needed, no credit card. You get 2,000 code completions and 50 chat requests per month. That's more than enough for a session like this and for your regular coursework.
>
> Cursor has a free "Hobby" tier with limited completions. But even better, if you verify as a university student, you get Cursor Pro free for a full year — that includes unlimited completions and 500 fast premium requests per month. I'd highly recommend signing up for this.
>
> ChatGPT has a free tier that gives you access to GPT-4o with daily usage limits. It's great for learning and for asking questions about code concepts.
>
> Claude — the AI by Anthropic — also has a free tier with daily limits. Claude Code, the terminal tool we talked about, is accessible through a Claude subscription.
>
> And the browser-based builders — Bolt.new, Lovable, v0 — they all have free tiers with daily token caps. For Bolt.new, you get about 1 million tokens per month with a 300,000 daily limit. That's roughly 3 to 8 meaningful prompts per day — tight, but enough for a workshop session.
>
> The bottom line: no paid subscriptions are needed for this entire course. For my demos, I'll be using my own Claude subscription and ChatGPT API credits, but everything you need to follow along is available for free.

---

## Slide 13 — What You Need to Get Started

> Before our next session, there are a few things I'd like you to set up so we can hit the ground running.
>
> First, if you don't already have one, create a GitHub account at github.com. This is essential — it's where your code will live and it unlocks Copilot.
>
> Second, apply for the GitHub Student Developer Pack using your Griffith email address. This gives you free access to a bunch of developer tools, including Copilot Pro. One heads up: the verification process can take a few days, sometimes up to a week, so don't leave this to the last minute.
>
> Third, download and install Cursor from cursor.com. It's free to download and it's the main IDE we'll be using for demonstrations.
>
> Fourth, make sure you have VS Code installed as well — we'll use it for some Copilot-specific demos.
>
> And if you're planning to follow the Java track — which aligns with OOSD — make sure you have JDK 17 or later installed, plus either IntelliJ IDEA or VS Code with the Java extension pack.

---

## Slide 14 — Contents (Section 4 highlighted)

> Now for what I think is the most important part of today's session. AI tools are powerful, but they're not magic, and using them without understanding their limitations can actually make you a worse developer. Let's talk about when AI helps and when it hurts.

---

## Slide 15 — When AI Helps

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

## Slide 16 — When AI Hurts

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

## Slide 17 — Demo Activity

> Alright, let's put this into practice. We're going to solve one coding problem three different ways so you can see the difference between manual coding, Copilot's inline completions, and Cursor's chat and Composer features.
>
> If you're interested in the React track — which aligns with MAD — the task is to build a ProductCard component. This is a reusable UI component that displays a product with its name, price, an image, and a conditional "SOLD" badge. It uses props, conditional rendering, and basic CSS styling.
>
> If you're more interested in the Java track — which aligns with OOSD — the task is to build a Product class. This includes private fields, constructors, getters and setters, a toString method, and an equals method. Classic object-oriented programming.
>
> For each approach, I want you to pay attention to: How fast was it? How correct was the result? How much did you have to fix or tweak? And most importantly — do you understand the code that was generated?
>
> _[Instructor performs live demo here — approximately 15-20 minutes]_
>
> After the demo, let's discuss as a group: What did the AI get right? What did it get wrong? Were you surprised by anything?

---

## Slide 18 — Questions

> That's the content for today's session. Before we wrap up, does anyone have questions? This could be about anything we covered — LLMs, the tools, academic integrity, the demo, or anything else on your mind.
>
> _[Take questions from the audience — approximately 5 minutes]_

---

## Slide 19 — Thank You

> Thank you all for coming to Session 1. Just to recap — today we covered how AI coding tools work under the hood, the three main categories of tools, what's available for free, and the important conversation about when AI helps versus when it hurts.
>
> For next time, please make sure you've set up your GitHub account, applied for the Student Developer Pack, and installed Cursor and VS Code. If you're on the Java track, get your JDK installed too.
>
> In Session 2, we'll do a deep dive into IDE assistants — specifically Copilot and Cursor. We'll learn prompt engineering for code, how to do multi-file edits with Cursor's Composer, and how to critically review AI-generated code. It's going to be much more hands-on.
>
> If you have any questions between sessions, feel free to reach out through the GCC Discord or come find me during office hours. See you next time!
