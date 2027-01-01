# MAX MUSIC INC. — Subsystem Inventory
**WP004 deliverable** · Evidence-led repository map · 2027-01-01

## Repository structure

Root contains `.gitignore`, `README.md`, `package.json`, `wrangler.jsonc`, `wrangler.demo.jsonc`, `docs/`, `scripts/`, `src/`, `support/` and `test/`.

### Source modules

| Module | Files observed | Inventory interpretation |
|---|---|---|
| `src/admin` | catalog.js, session.js, staff.js, storage.js | Staff/catalogue admin, sessions and local persistence |
| `src/catalog` | ingestion.js, rights.js, studio-candidate.js, validation.js | Metadata intake, validation, rights review, candidate preparation |
| `src/enterprise` | authority.js, commercial.js, operations.js, router.js, service.js, workspaces.js, ui/ | Role authority, command orchestration, commercial/operations, tenant workspaces and UI |
| `src/finance` | allocation.js, statements.js, usage.js | Usage-derived statements, split calculations, adjustments |
| `src/governance` | audit.js, coordinated-recovery.js, policy.js, recovery-plan.js | Actor resolution, audit, recovery authorization |
| `src/identity` | claims.js, registry.js, relationships.js | Party and affiliation registry, claims, aliases and lineage |
| `src/immersive` | event.js, registry.js, stage.js, storyboard.js | Local stage, rehearsal/event and visual storyboard |
| `src/infra` | budget.js, capabilities.js, ports.js | Spend/activation limits and blocked external adapters |
| `src/institution` | app.js, audience.js, index.html, local.js, manifest.js, operations.js, quota.js, release.js, render.js, service.js, studio.css, studio.js, submissions.js | Local institutional tenant, workflow, studio desks, rendering and audience projection |
| `src/listen` | app.js, art/, bootstrap.js, continuity.js, fixtures.js, http.js, index.html, library.js, recovery.js, room-config.js, room-scene.js, room.js, sleeve.js, style.css | Browser listener, synthetic fixtures, library, playback, continuity and immersive room |
| `src/media` | assets.js, intake.js, mix.js, versions.js, wave.js | Audio/media intake, WAV checks, processing, asset and version integrity |
| `src/ops` | reconcile.js, support.js | Operational reconciliation and support case flow |
| `src/platform` | discovery.js, eligibility.js, limits.js, shell.js, usage.js, worker.js | Platform projection, access eligibility, rate limits, usage receipts and Worker |
| `src/recovery` | checkpoint.js, custody.js, ledger.js, media.js, reconcile.js | Integrity ledger, checkpoint, custody and recovery verification |
| `src/studio` | handoff.js, production.js, projects.js | Production project, take, deliverable and handoff logic |
| `src/tester` | client.js, index.html, profiles.js, server.js | Local tester interface and profiles |
| `src/workforce` | assessment.js, qualify.js, registry.js, tasks.js, taxonomy.js, tools.js | Human qualification, assessment, task and tool authorization |
| `src/demo` | directory present | Historical/demo boundary; exact file list not expanded in this inventory |
| `src/server.js` | server.js | Local development/test HTTP entrypoint |

### Supporting directories

- `support/`: enterprise fixture/rehearsal, listener helper, publication helpers, simulated custody.
- `scripts/`: local startup, build, recovery, rehearsal, browser checks, load/stage/profile scripts and historical demo build.
- `test/`: automated tests covering backup, catalogue, continuity, custody, demo boundary, enterprise flow/policy, foundation, governance, institution isolation/quota, institution workflow, listener, media, platform, publication, recovery, room, sleeve, tester feedback, versions and WP015/WP016.

## Application and service surfaces

| Surface | Entrypoint | Local endpoint | State |
|---|---|---|---|
| Base service | `src/server.js` | `127.0.0.1:3000` | Development/test only |
| Staff/catalogue admin | `src/admin/catalog.js` via server | `/admin` routes | Optional local key |
| Listener | `src/listen/http.js` | `/listen` | Optional local store |
| Institution | `scripts/institution.js` | `127.0.0.1:3035/enterprise` | Local synthetic tenant |
| Canonical Worker | `src/platform/worker.js` | Cloudflare Worker route | Config/build present; deployment not verified |
| Tester | `src/tester/server.js` | Script-defined | Local testing only |

## Workflow coverage observed

- Catalogue submission, metadata validation, restricted intake and human review.
- Staff provisioning, session controls and audit.
- Media intake, canonical WAV validation, asset checksums and immutable versions.
- Rights evidence and scoped approval, with playback/preview eligibility enforcement.
- Listener account/library, playback queue, preferences, recent listening and continuity.
- Artist/label party enrollment, invitations, affiliations and project mandates.
- Project briefs, qualification, jobs, production takes/deliverables and review.
- Institutional production desk orchestration and output receipts.
- Immersive stage, camera/cut storyboard and private rehearsal/audience primitives.
- Synthetic usage receipts, finance statements, allocations, adjustments and reconciliation.
- Checkpoint, restricted export, custody and recovery verification.

## Important distinction

A module, route, test or local workflow is evidence of code and local behavior only. It is not proof of a deployed microservice, third-party integration, real artist account, licensed catalogue, operational studio, payment rail or live streaming business.

## Follow-up inventory needed

1. Expand the exact file inventory for `src/demo` and nested UI/art directories.
2. Execute `npm test` and `npm run build` in a Node 24 checkout; retain logs and commit SHA.
3. Review all tests and scripts for actual coverage versus mock/synthetic behavior.
4. Inspect Cloudflare account resources and bindings using authorized account access.
5. Map every external interface to an approved contract, identity, scope and owner.
