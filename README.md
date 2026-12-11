# Sanhei Bills 2

The Sanhei Bills Tool: an Angular app on Firebase (Hosting, Realtime Database, Cloud Functions).

## Setup

Install Node and Bun from `.tool-versions` (asdf), then:

```sh
bun install
cd functions && npm ci
```

## Development

- Dev server: `bun run start`
- Format, lint, test and build: `bun run ready`
- Format and lint only: `bun --bun vp check` (`--fix` to fix)
- Tests in watch mode: `bun run test`
- Functions: `cd functions && npm run ci`

## Deployment

Merging to `main` deploys to Firebase (`.github/workflows/deploy-main.yml`).

## Dependencies

See [docs/updatingDependencies.md](docs/updatingDependencies.md).
