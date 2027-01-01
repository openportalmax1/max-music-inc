# MAX MUSIC INC. — Enterprise Architecture
**Work package:** WP004  
**Status:** Reconstructed from repository evidence; documentation proposal  
**Source branch:** `coderabbit/music-enterprise-discovery/7cf246b8`  
**Assessment date:** 2027-01-01

## 1. Executive definition

MAX MUSIC INC. is an independently scoped music enterprise application in the MAX// ecosystem. The current repository is a Node.js 24 local-development foundation containing a listener experience, catalogue and media administration, a multi-role institutional workflow, music production, rights/eligibility controls, finance/reconciliation logic, immersive rehearsal primitives, recovery controls, and a Cloudflare Worker asset/API gateway.

This is a software architecture statement, not proof of legal incorporation, corporate ownership, live commercial operations, licensed catalogue rights, active payment processing, or production deployment.

## 2. Repository baseline

- Repository: `openportalmax1/max-music-inc`
- Repository ID: `1518674761`
- Visibility: public
- Owner type: GitHub personal user account (`openportalmax1`)
- Default branch: `coderabbit/music-enterprise-discovery/7cf246b8`
- Repository metadata reports admin/maintain/push access for the connected account.
- The branch README says the repository is an independent music streaming commission and describes WP003 as loopback-only development with no external dependencies, customer data or music.
- Node engine: `24.x`; package version: `0.1.0`; package marked `private: true`.

The README also references an empty public repository under `jurreaumax1354/max-music-inc` and explicitly says authorized namespace and visibility must be confirmed before initialization or publication. The current repository's existence and permissions do not resolve that governance decision.

## 3. Logical architecture

```text
                         MAX// ECOSYSTEM
                               |
                   Approved, scoped interfaces
                               |
                       MAX MUSIC INC.
                               |
         +---------------------+---------------------+
         |                     |                     |
     LISTENER              MUSIC CORE          INSTITUTION
     EXPERIENCE            SERVICES            WORKSPACE
         |                     |                     |
   accounts/library       catalogue/rights      parties/mandates
   discovery/playback     media/versioning      projects/roles
   continuity             eligibility           studio workflow
         |                     |                     |
         +---------------------+---------------------+
                               |
                   FINANCE / OPERATIONS / AUDIT
                               |
                RECOVERY / CUSTODY / GOVERNANCE
                               |
                   PLATFORM DELIVERY BOUNDARY
                               |
                  Cloudflare Worker + ASSETS
                               |
                separately qualified PLATFORM
                     backend binding (required)
```

This is a logical map of repository responsibilities. It does not imply that each module is a separately deployed service.

## 4. Subsystem inventory

| Area | Source | Responsibility / observed scope |
|---|---|---|
| Admin | `src/admin/` | Catalogue administration, staff/session controls, local storage |
| Catalogue | `src/catalog/` | Ingestion, metadata validation, rights decisions, studio candidate |
| Enterprise | `src/enterprise/` | Authority, role-scoped commands, commercial and operational workflows, router |
| Finance | `src/finance/` | Usage aggregation, allocations, statements, adjustments |
| Governance | `src/governance/` | Audit, policy actor resolution, coordinated recovery and recovery plans |
| Identity | `src/identity/` | Party registry, claims, affiliations, identity relationships and lineage |
| Immersive | `src/immersive/` | Stage, event/rehearsal, visual registry and storyboard |
| Infrastructure | `src/infra/` | Budget/capability limits and external port adapters |
| Institution | `src/institution/` | Tenant manifest, local authority, integrated workspace, production, audience and release |
| Listener | `src/listen/` | Browser listener, fixtures, library, playback, room and continuity |
| Media | `src/media/` | Intake, validation, audio processing, assets and immutable versions |
| Operations | `src/ops/` | Support and operational reconciliation |
| Platform | `src/platform/` | Worker routing, discovery, eligibility, usage and limits |
| Recovery | `src/recovery/` | Ledger, checkpoint, custody, media and reconciliation |
| Studio | `src/studio/` | Projects, production takes, handoff and deliverables |
| Tester | `src/tester/` | Local tester client, profiles and server |
| Workforce | `src/workforce/` | Qualification, assessments, tasks, taxonomy and tool permissions |
| Demo | `src/demo/` | Historical/demo-specific assets; not canonical platform selection |
| Support | `support/` | Fixtures, rehearsal, listener, publication and simulated custody helpers |

## 5. Primary execution surfaces

### Local listener / admin
- Entrypoint: `src/server.js`; script: `npm start`.
- Runtime is restricted to `development` and `test`.
- Binds to `127.0.0.1`; default port 3000.
- Health routes are local process/readiness probes, not production dependency checks.
- Listener service is optional and enabled only when `MAX_MUSIC_LISTENER_DIR` is set.
- Staff administration is optional and depends on `MAX_MUSIC_ADMIN_KEY`.

### Local institution
- Entrypoint: `scripts/institution.js`; script: `npm run institution`.
- Requires Node 24, FFmpeg with libvpx-vp9 and libvorbis, a new absolute private `MUSIC_ROOT`, institution ID, model, owner and operator.
- Binds to loopback; default port 3035.
- Uses synthetic inputs and local private records.
- The application explicitly does not establish external identity, encrypted storage or OS isolation.

### Canonical Worker build
- Entrypoint: `src/platform/worker.js`; configuration: `wrangler.jsonc`.
- Build: `npm run build`; output: `.platform-build/public`.
- Canonical asset manifest is checked by `scripts/build-platform.js`.
- API requests require a separately qualified private `PLATFORM` binding; absent binding returns 503.
- `workers_dev` and preview URLs are disabled in the checked-in configuration.
- A Worker configuration is not evidence of a deployed Worker, backend, domain, account, secret or live service.

## 6. Data and trust boundaries

The repository uses local JSON-backed storage through `src/admin/storage.js`, with separate roots for listener/catalogue/institution data and checksummed/ledger-style recovery mechanisms in relevant workflows. The institutional runbook requires a new private root outside the checkout and warns against putting state or credentials in Git.

Trust domains to preserve:
1. Listener identity and personal library.
2. Catalogue/staff administration.
3. Institution tenant and role authority.
4. Rights, media versions and playback eligibility.
5. Finance and usage reconciliation.
6. Recovery witnesses and custody evidence.
7. External MAX// provider interfaces.

Do not merge these into a shared database or grant implicit cross-domain access. Any shared MAX// capability must be introduced through an explicit, versioned, scope-limited interface with independent service identity, tenant mapping, audit evidence, failure behavior and revocation.

## 7. Authority and roles

The institutional local model defines sponsor, reviewer, recovery, producer, artist, label, finance, ICV, editor, listener, industry and support roles. These are application roles, not proof of individual professional identities or a deployed IAM system.

The institution manifest supports max-owned, client-owned and max-managed ownership/operator arrangements. Its external adapters are deliberately blocked; the seven port categories require evidence and cannot be invoked. The model is local and zero-spend, with public deployment, activation, cards and upgrades disabled.

## 8. Architectural invariants

- No real music or customer data in the local synthetic baseline.
- Uploading media does not confer ownership, a license or playback rights.
- Playback is gated by reviewed media bindings, evidence, territory, purpose and time scope.
- Distribution readiness remains false in the observed local institutional workflow.
- Financial statements derive from qualified synthetic usage and approved agreements; allocations reconcile to a defined pool.
- External infrastructure activation is disabled in the local institution adapter.
- Recovery exports are restricted evidence artifacts, not automatic live restores.
- Demo and historical paths must not be silently substituted for the canonical platform.
- No MAX-PORTAL, Portal-OS1 or MAX customer data dependency is assumed.

## 9. Production target (not yet qualified)

A production architecture would require separately approved components for identity, persistent data, object/media storage, rights evidence, event/audit retention, streaming delivery, payments/ledger settlement, key/secret management, observability, backup/custody, incident response and release governance. Each must have a named owner, contract, threat model, service-level target, budget, data classification and test evidence before deployment.

## 10. Decision log

| ID | Decision |
|---|---|
| A-01 | MAX Music remains a distinct enterprise boundary within MAX//. |
| A-02 | Shared MAX// services are integrations, not implicit shared ownership or data access. |
| A-03 | Keep local synthetic, demo and historical workflows distinct from production paths. |
| A-04 | Preserve repository history and existing module provenance; no destructive consolidation in WP004. |
| A-05 | Do not activate Cloudflare, payment, external identity or provider adapters without explicit authority and qualification. |
| A-06 | Repository namespace/legal ownership remains an unresolved governance decision. |

## 11. Evidence limitations

This reconstruction is based on the checked-out repository metadata, README, package/configuration, source files and existing runbooks/tests on the source branch. It does not execute the test suite, inspect private Cloudflare accounts, verify live service state, validate legal rights, or establish external provider contracts. Any claim of production readiness requires separate evidence.
