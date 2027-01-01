# MAX MUSIC INC. — WP011 No-Payments Real-User Pilot

**Status:** engineering qualification in progress; not a deployment or pilot authorization.  
**Branch:** `work/wp011-no-payments-real-user-readiness`  
**Starting source:** WP009 interchange candidate `179a7f93726e5f0445c482b9c24366b72d019bf1`, with WP010 quality gates and readiness contract carried forward.  
**Release target:** invited real users/testers; payments, checkout, subscriptions, invoicing, royalties, payouts and settlement remain disabled.

## 1. Verified repository and CI baseline

- Repository: `openportalmax1/max-music-inc`, a public fork of `openportalmax/max-music-inc`.
- The fork's default branch is `coderabbit/music-enterprise-discovery/7cf246b8`; there is no `main` branch. Repository ownership, namespace authority and whether this fork is the canonical MAX Music source remain human governance gates.
- WP010 candidate `fedb4d8acef67bb2a91900ba4e56608b2efcd256` passed both push and pull-request quality runs `53175382493` and `53175387596`. The run log records 96 tests passing, a successful canonical build of 19 assets, and a verified manifest with SHA-256 `4a3cd159bccb829438d541bc9cd1400eadb21c1f84670df2b78bf53784bd288`.
- WP009 candidate `179a7f93726e5f0445c482b9c24366b72d019bf1` has a failing standalone workflow because its media tests require FFmpeg. The consolidated WP010 workflow already installs FFmpeg. This WP011 branch also corrects the WP009 workflow to install the deterministic encoder before tests; a fresh branch run is required to verify the correction.
- PRs #1–#4 remain draft and unmerged. PR #4 is WP010 and passes, but its head does not include the WP009 interchange branch. This WP011 branch consolidates WP009 source with WP010 CI/readiness artifacts; it does not silently merge or close the existing draft PRs.

## 2. Actual implementation boundary

### Existing and verified in source
- Node 24 local staff, catalog, rights-review, media intake, immutable-version, listener, studio, workforce, finance/reporting and recovery workflows.
- Synthetic institutional roles include sponsor, reviewer, recovery, producer, artist, label, finance, ICV, editor, listener, industry and support.
- Local institutional state uses private filesystem snapshots, process-local credentials and a local witness/ledger. The local runner binds to loopback and refuses production mode.
- The listener and tester workflows are local or process-memory fixtures. The tester invitation map, sessions and feedback are not durable hosted identity or tenant storage.
- The public Worker shell serves a fixed asset allowlist and proxies API routes to `env.PLATFORM`; it returns 503 when that private service binding is absent.
- `wrangler.jsonc` disables workers.dev and preview URLs and declares no D1, R2, service, AI, identity or production bindings. It has no verified account/zone target.
- `wrangler.demo.jsonc` points at a historical demo D1 UUID. It is not an approved staging or production target and must not be reused.
- The WP009 interchange contract validates package metadata and paths; it does not inspect actual media bytes, prove rights, ingest a DAW project or establish a live DAW connector.

### Not verified or not implemented as hosted production capabilities
- No qualified private `PLATFORM` Worker/backend, durable user identity/session store, tenant D1 schema, private media bucket, production key custody, backup/restore service, rate limiting, operational monitoring or live tester administration.
- The local `icv` role and workforce taxonomy are not an authenticated connection to MAX ICV. The local workflow/tool registry is not proof of BEEMAX execution.
- No verified BEEMAX service contract, model/provider budget, ICV service binding, signed cross-service identity, or revocation path for MAX Music.
- No verified real catalog, cleared media, artist/label rights agreements, distribution license, or user-consent record.
- No custom domain, registrar/DNS ownership or Cloudflare zone is established. Do not invent a hostname.
- No payments are active or in scope for this pilot.

## 3. Target no-payments architecture

1. **Public application Worker:** retain the fixed asset allowlist and CSP/security headers. It may serve the invited pilot UI, but every private API route must authenticate through the backend. Keep the media bucket private; never publish it as an R2 public bucket.
2. **Private PLATFORM Worker:** implement the backend behind a Worker service binding. It owns identity, tenant authorization, session/CSRF enforcement, role checks, idempotency, audit, project state and all rights decisions. Do not call it through a public URL.
3. **D1:** store tenant metadata, user identities, invitations, persistent sessions, idempotency receipts, audit events, rights grants/revocations, media metadata, BEEMAX/ICV operation records and quota accounting. Use parameterized statements, tenant-scoped predicates, deterministic pagination, optimistic concurrency and explicit migrations.
4. **R2:** store private originals and generated derivatives as immutable objects. Authorize tenant, role, current rights scope, exact media version and purpose before reads or downloads. Stream bounded request/response bodies; never return public bucket URLs or shared-cacheable private media.
5. **Identity:** build invite-only account provisioning, password/session rotation, secure cookies, CSRF, rate limits, revocation and auditable role changes. Do not use local synthetic credentials or the process-memory tester map in hosted environments. MFA or a verified external identity provider remains a pilot gate.
6. **Studio and media:** support project/session interchange, actual file-byte validation, provenance, malware/quarantine state, immutable versioning, rights review and scoped private preview. A metadata-valid package alone cannot be played or distributed.
7. **BEEMAX:** expose a narrow, schema-constrained, budgeted capability with explicit user/tenant authorization, provenance, bounded context/output, idempotency, audit and human review for consequential actions. Fail closed if the provider binding or budget is absent.
8. **ICV:** use a private service binding and a versioned signed contract with distinct service identity, short-lived authorization, assignment/capability checks, idempotency and revocation. Do not treat a local `icv` role or a shared unscoped HMAC secret as cross-app identity proof.
9. **Payments:** omit payment routes and provider bindings from the pilot build. Add negative tests proving checkout, subscriptions, invoice, royalty, payout, settlement and payment webhooks are unavailable. No money movement, billing or payment data collection.
10. **Operations:** enable structured logs and traces, health/readiness, quota alarms, abuse controls, backup/restore drills, incident runbook, retention/deletion workflows and an owner-approved support rota before pilot activation.

## 4. Implementation sequence

| Work package | Deliverable | Exit gate |
|---|---|---|
| WP011.1 | Cloudflare-compatible backend contract, D1 migration and tenant-safe persistence adapter | Local D1/SQLite tests prove transaction rollback, optimistic concurrency, tenant isolation and migration reapply |
| WP011.2 | Persistent invitation, identity, session, CSRF, rate-limit and revocation service | Security tests pass; no synthetic bootstrap account or process-local session in hosted runtime |
| WP011.3 | Private R2 media adapter, immutable object keys, checksum/quarantine, scoped streaming | Cross-tenant, revoked, expired, wrong-purpose and corrupted-object requests all deny |
| WP011.4 | Studio project and DAW interchange backend; real byte inspection | Positive/negative package, media, size, format, path and idempotency tests pass |
| WP011.5 | BEEMAX provider contract and cost/quota ledger | Model calls are disabled without approved binding/budget; outputs schema-validated and auditable |
| WP011.6 | ICV service-binding contract and assignment authorization | Distinct caller identity, signed short-lived authorization, assignment/capability validation and revocation proven |
| WP011.7 | Security, observability, backup/restore and no-payments negative suite | Full recovery and adversarial tests pass; all payment paths remain absent/disabled |
| WP011.8 | Staging deployment and invited pilot rehearsal | Isolated staging acceptance, human identity/rights/domain/support approvals and controlled tester authorization |

## 5. Human and external gates

Automation must not fabricate or bypass:
- canonical repository/fork ownership and namespace authority;
- the authorized MAX Music operating entity and public brand/publishing authority;
- custom domain, registrar ownership and DNS change approval;
- Cloudflare account, budget, storage region/retention and production secret ownership;
- external identity provider/MFA and the authorized first sponsor/bootstrap invitation;
- artist, label, contributor and rights-holder identity and binding agreements;
- rights clearance for every real recording, composition, sample, artwork and video;
- real-user privacy terms, consent, retention/deletion policy, jurisdictional review and support coverage;
- BEEMAX and ICV cross-application integration authority and scoped service credentials;
- the pilot cohort, accountable operator, incident response and final go-live authorization.

## 6. Release rules

- A passing CI run is source-quality evidence, not production readiness.
- A local rehearsal, synthetic user, fixture rights decision, mock provider or successful asset build is not a real identity, live integration or license.
- Staging data and media must be isolated from Portal, Marketplace and all production resources.
- The first real-user pilot is invite-only and no-payments. Payment and financial capabilities stay unavailable in UI, API, configuration, webhook routing and service bindings.
- Production deployment is NO-GO until WP011.1–WP011.8 and the human gates are independently evidenced.

**Next WP:** WP011.1 — Private PLATFORM Backend and Tenant-Safe D1 Foundation.  
**Objective:** Turn the current fail-closed Worker shell into a testable private service boundary with durable tenant-scoped state, without exposing real users or enabling payments.  
**Immediate deliverable:** D1 migration, transaction-safe persistence adapter, local schema tests, backend route contract and exact-SHA CI evidence.
