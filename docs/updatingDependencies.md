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

Independently of this, `npmMinimalAgeGate` in [.yarnrc.yml](../.yarnrc.yml) keeps yarn off anything
published in the last three days.

## Blocked upgrades

None at the moment

## Dependencies that must be updated together

### Angular

Update Angular with `yarn ng update`, one major at a time (the migrations only run from one major to the
next). `@angular/*`, `@angular-devkit/*`, the Angular CLI, `@angular/material` and `@angular/cdk` move
together, and `@angular/fire` and `typescript` must match the versions that Angular major supports.

### Functions

`functions` has its own `package.json` and `yarn.lock`: update them separately.
