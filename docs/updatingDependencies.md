# Updating dependencies

Notes on updating dependencies, e.g. when resolving a vulnerability. Some dependencies cannot be updated
in isolation, and some must not be updated at all right now; this document lists those that need special
handling.

Read this document before updating a dependency — manually, with an agent, or when reviewing a merge
request.

## Cooldown for majors

Only adopt a major once its **`x.0.0` release is at least two weeks old**. The cooldown applies to the
major itself, not to the releases inside it: as soon as `x.0.0` has aged, take the newest `x.y.z` — a
fresh patch on an established major does not restart the clock. A `0.x` minor bump is not a major.

Independently of this, `minimumReleaseAge` in [bunfig.toml](../bunfig.toml) keeps Bun off anything
published in the last three days, and `min-release-age` in [functions/.npmrc](../functions/.npmrc) does
the same for npm.

## Blocked upgrades

- Angular 22 needs AngularFire 22 (and with it firebase 13), released on 08.12.2026: wait until
  22.12.2026
- TypeScript 6+ and Vitest 5 in the app: Angular 21 supports TypeScript < 6 and Vitest 4

## Dependencies that must be updated together

### Angular

Update Angular one major at a time (the migrations only run from one major to the next), together with
Material and AngularFire:

```sh
bun run ng update @angular/core@<major> @angular/cli@<major> @angular/material@<major> @angular/fire@<major>
```

`@angular/build`, `@angular/cdk` and `typescript` move with them, and `vitest` must match the version
`@angular/build` supports.

### Functions

`functions` has its own `package.json` and `package-lock.json` (npm): update them separately.
