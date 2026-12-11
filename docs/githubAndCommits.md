# Git and commits

The repository is worked on by several people and AI sessions in parallel, each in its own worktree.

## Workflow

1. Start every task in its own worktree and branch from `origin/main`:
   `git worktree add -b feature/<yymm>-<description> .claude/worktrees/<name> origin/main`, then
   `yarn install` (and `cd functions && yarn install` when touching the functions).
2. Commit on the branch. Stage explicit paths (never `git add -A` on the whole tree), never use a bare
   `git stash` (the stash is shared by all worktrees).
3. When done: `git fetch origin && git rebase origin/main`, run `yarn run ci`, push and open a PR
   (always, even if you merge it right away), then `gh pr merge --rebase`. Never a merge commit.
4. Merging to `main` deploys to production. Watch the deploy on `main` until it is green, then remove the
   worktree and the branch.

Keep every commit green.

## Commits

- Title max 72 characters, description max 105 characters per line.
- Mark work done by AI in the name of the developer (commit trailer, comments).
- cancel superseded pipelines we caused (e.g. after pushing again): keep only the newest pipeline per
  branch running.
