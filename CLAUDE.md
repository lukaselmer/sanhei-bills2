# Sanhei Bills 2

Most rules below are shared with other projects through
<https://github.com/lukaselmer/claude-config/blob/main/CLAUDE.md>: a change to one of them probably
belongs there too

App: Angular single-page app (Angular Material, AngularFire) on Firebase Hosting, data in the Firebase
Realtime Database. Firebase Cloud Functions under `/functions`, with their own `package.json` and
lockfile.

Stack (general preferences, not every app uses all of them): Vite+, TypeScript, NodeJS/Bun, Bun.serve
(Hono when an app needs routing/middleware or must run outside Bun), React, Vite, Vitest, OXLint, OXFmt,
Playwright, MUI, Zod, GitHub CI

This app: Angular CLI (`@angular/build`), TypeScript, Node, Bun, Vite+ (Oxlint, Oxfmt), Vitest,
Playwright, Firebase, GitHub CI

Style: async/await (no .then(), .catch()), avoid classes, The Step-down Rule

Tests: Vitest through the Angular CLI, in headless Chromium, co-located `*.spec.ts`. Aim for behavioral
tests, not implementation.

Package manager: Bun (`bun install`, `bun add <pkg>`, `bun remove <pkg>`), never `npm`, `yarn` or `pnpm`
at the root. `bunfig.toml` only installs versions older than 3 days, and no dependency runs install
scripts. The functions use npm (`npm ci`, `npm install <pkg>`): Cloud Functions builds need a
`package-lock.json`

Runtime: Node (`.tool-versions`) runs the Angular CLI, the Firebase CLI and the functions. Bun runs the
scripts and `vp` (`bun --bun vp`)

Everything (format, lint, test, build): `bun run ready`, and `cd functions && npm run ci` for the
functions

Format and lint: `bun --bun vp check` (`bun --bun vp check --fix` to fix)

Test: `bun run test` (watch), `bun run test --watch=false` (once)

Build: `bun run build`

Dev server: `bun run start`

Lint and format rules live in `vite.config.ts`, TypeScript strictness in `tsconfig.json`. Keep them
strict: fix the code, don't loosen a rule or add a disable comment

Vitest: Never use jest, always use vitest

Storage: Use Valkey ("Redis" means Valkey), only use Postgres if querying is important, or
reliability/consistency is crucial. This app keeps its data in the Firebase Realtime Database

Validation: Zod schemas start with `zod` prefix. `export type TypeTests = ...` to ensure zod schemas and
interfaces/types are compatible. Simple interfaces/types for better readability

Type tests example:

```ts
export type TypeTests =
  | AssertTrue<IsExact<z.infer<typeof zodAppInfo>, AppInfo>>
  | AssertTrue<IsExact<z.infer<typeof zodRoleId>, RoleId>>
```

Style: TypeScript strict mode, single quotes, no semicolons

Pure functions, no shared mutable state, array methods over loops, no advanced FP patterns (monads,
point-free style)

Conditionals: no `switch`, prefer ternaries, e.g. `return a ? x : b ? y : assertNever(value)`

Arrow functions without braces where possible: `const f = () => value`, not `() => { return value }`

Prefer `Array.fromAsync()` with filter/map over `for await` loops with manual accumulation

Prefer Bun/Node.js built-ins (`node:fs/promises`, `node:path`) over npm packages

Functions instead of classes (Angular components, directives, pipes and services stay classes),
composition over inheritance, services for state and side effects, no logic in components (move it into
pure functions or services), no functions in functions

Global state: injectable services (signals), avoid passing state through many component inputs

Naming: readable names which are easy to understand

Small functions (aim for 5, less than 20 lines is acceptable) with a single responsibility

Comments: default to none. Assume a professional reader: never explain what they know (browser limits,
protocol basics, the language). Never restate the code, never `@module`. Fix the name or the
decomposition instead. Design rationale belongs in `docs`, only rarely in code. Existing files have many
comments: not the standard

When a comment is warranted, keep it short (prefer a trailing one-liner over a multi-line block) and
don't name other functions/files in it, so it can't go stale when those are renamed

Angular components under 50 lines (class and template each), composition, up to 100 lines are acceptable
when further decomposition would harm readability

Forbidden constructs: enums (use string literals instead), inheritance (use composition instead), `any`
types, type casts (`as`, unless absolutely necessary), functions in functions

Never escape the type checker with the non-null assertion `value!` (tests may). Narrow the value and
throw with a message that says what was missing, so a wrong configuration fails loudly and readably

Simple types and interfaces, no inheritance

Clean, intuitive API surface, avoid optional parameters, prefer objects over multiple (string)
parameters, avoid boolean flags

Tests as production code, clean, readable, maintainable tests, The Step-down Rule for tests

The Step-down Rule: Write code so that it can be read top to bottom, order functions from abstract to
concrete

Naming for variables, functions, constants: camelCase

Naming for types, interfaces, Angular components: UpperCamelCase

Naming: HttpError, not HTTPError, ApiClient, not APIClient

Undefined over null for missing values

In general, don't use optional or default parameters in functions, prefer explicit parameters

If there are many parameters for a function, use an props object with named properties

_always_ use the "step-down rule" when writing code, also for interfaces and types where possible. Never
forget about it.

Don't add new dependencies without flagging it. Beware of supply chain attacks, especially with recently
released versions

Before updating a dependency, check `docs/updatingDependencies.md`: some upgrades are blocked, and some
must be updated together (e.g. Angular)

When fixing a bug, write the failing test first

Remember The Step-down Rule

Before every commit, re-read your own diff and check it yourself: step-down ordering, no functions in
functions, and no comment that restates the code or names another function/file. Fix what you find before
committing, not after review

If you use `vi.hoisted` or `vi.mock(..., async () => (...)`, try using `mockedFunction` helper instead

If you use commits or github merge requests: follow the instructions in `docs/githubAndCommits.md`

Every task gets its own worktree, branch and PR (easy to review, even if merged right away). When done,
rebase onto the default branch (`origin/main`, `origin/develop`, …) and `gh pr merge --rebase` (never a
merge commit)

Merging to `main` deploys to production (Firebase Hosting and Functions)

Share the PR link right away so the user can review before CI finishes. After merging, still watch the CI
run in the chat until it finishes (and the deploy, if any), then tell the user the result and the link to
check out

Rebase onto the default branch before the final push. Prefer rebase over cherry-pick, and always rebase
non-interactively (`GIT_SEQUENCE_EDITOR=true`, or plain `git rebase`)

Git commit messages: title (max 72 characters), description (max 105 characters per line)

Worktrees live in `.claude/worktrees/<name>`:
`git worktree add -b feature/<yymm>-<description> .claude/worktrees/<name> origin/main`, then
`bun install` in it. Other sessions work in parallel: stage and commit explicit paths, never use a bare
`git stash`

Before treating any failure as caused by your change, check whether it already fails on the default
branch (e.g. audit-dependencies). If it does, leave it alone and say so

Task notes: keep notes in `docs/taskNotes/{YY}/{MM}/{DD}-{ISSUE}-{description}.html` (e.g.
`26/10/10-SM-1234-show-news-of-wohlen.html`), always as a single self-contained HTML file (inline CSS, no
external resources). Date is when the task note was created.

Mark things you 🤖 do in the name of the developer (github comments, PR description, ticketing system
comments, emails, WhatsApp messages, ...)

Use absolute TypeScript imports (from `src`, e.g. `app/bills/bill`)

Always write in US English, never British (trash not bin, color not colour, canceled not cancelled,
catalog not catalogue), except user-facing app content such as the German UI texts. When German, use the
personal "du" form, except if the project explicitly states it wants the formal "Sie" form (the printed
bills address customers with "Sie"). Always write in Swiss High German (Schweizer Hochdeutsch,
"Esszimmer", "Billet", "Velo", "Poulet", "3.414"), never dialect ("Chuchi"), never "Deutschlanddeutsch"
spelling ("Fahrrad", "Fahrkarte", "Hähnchen", "ß", "3,414").

If `edit` or `create` call times out, do not retry it: write file with `bash` heredoc instead

Be concise: short status updates and summaries, no recaps of what the user already knows

For changes the user reviews, make the smallest diff that does exactly what was asked: no reorganizing,
regrouping or rewording around it. Propose broader cleanups separately

Runtimes come from asdf: pin Node and Bun in `.tool-versions`, never in `.node-version`

"agents.md" or "AGENTS.md" means this `CLAUDE.md`: never create an `AGENTS.md`
