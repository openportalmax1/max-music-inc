# MAX MUSIC INC — WP010 Automated Production Readiness

**Status:** implementation work package; automated checks can be built and run in CI. This document is not a production approval.

## Objective

Advance the existing MAX MUSIC INC foundation toward a controlled real-user release without payments. Complete engineering work that can be performed and verified in source control. Keep human-only, account-owner, legal, rights-holder, provider and operational approvals as explicit release gates.

## Verified starting point

The repository's current foundation is deliberately bounded:

- Node.js 24 development/test runtime; local server rejects production mode and binds to loopback.
- A local institutional workspace supports synthetic artist, label, sponsor, reviewer, producer, ICV, editor, finance, listener, industry and support roles.
- The institutional runbook explicitly says local role credentials are synthetic and do not establish external identity, encrypted storage or OS isolation.
- Provider adapters are disabled unless a separately qualified contract is supplied.
- The canonical Cloudflare Worker delegates API traffic to a separately qualified `PLATFORM` service and returns 503 when that binding is absent.
- The local runbook says invoicing is disabled; the foundation record says no MAX resources are connected.
- Existing tests exercise a synthetic end-to-end institutional project and local recovery controls.

These are development capabilities, not proof of hosted production operation, real rights, independent custody or commercial readiness.

## Work that can be completed autonomously in the repository

1. **Continuous verification**
   - Run Node 24 tests on every push and pull request.
   - Build the canonical platform assets in CI.
   - Validate the generated asset manifest and expected asset inventory.
   - Keep CI read-only and free of production secrets.

2. **Release evidence**
   - Record test/build results against exact commit SHAs.
   - Keep synthetic fixtures separate from real customer and rights-holder data.
   - Fail closed when a required private backend or provider contract is absent.

3. **Contract and integration boundaries**
   - Keep MAX service adapters disabled until a versioned, owner-approved interface exists.
   - Require explicit service identity, tenant boundary, least-privilege scope, timeout, retry/idempotency rules, audit evidence and revocation behavior for each adapter.
   - Do not treat a stub, local fixture, mock, readiness endpoint or successful build as evidence of a live integration.

4. **Security engineering**
   - Preserve loopback-only local operation.
   - Do not commit credentials, signing keys, customer media, rights documents or authority files.
   - Require hosted identity, private object storage, encryption/key custody, abuse controls, rate limits, audit retention and incident response before real-user onboarding.
   - Keep payment and invoicing routes disabled for the no-payments release.

5. **Deployment preparation**
   - Validate the Worker bundle and static assets without deploying.
   - Keep the production Worker, private backend and storage as separate qualification targets.
   - Do not create or assume Cloudflare resources, bindings, secrets, budgets or provider accounts.

## Human-required gates — do not simulate or auto-approve

The following require an authorized human or external party:

- Confirm repository ownership, legal entity, namespace and publication authority.
- Approve Cloudflare account, production environment, budget, billing and resource creation.
- Supply and authorize production service identities, secrets and private backend tenancy.
- Approve MAX integration contracts and the specific scopes each service may access.
- Establish artist, label, producer and rights-holder identities and agreements.
- Verify ownership/licensing for every recording, composition, sample, image, video and other asset.
- Approve privacy terms, user terms, retention/deletion policy and applicable jurisdictional compliance.
- Assign accountable security, support, finance and incident-response owners.
- Approve real-user pilot cohort and support coverage.
- Approve any future payment, invoicing, royalty, tax or settlement activation.

No automation may manufacture consent, identity proof, rights ownership, legal approval, provider access or human sign-off.

## Release gates

| Gate | Automated evidence | Human/external evidence | Release rule |
|---|---|---|---|
| R0 Source integrity | CI tests, build, manifest validation | Repository ownership and branch policy | Required |
| R1 Identity | Auth integration tests and deny-by-default tests | Approved identity provider and account ownership | Required |
| R2 Data custody | Storage contract tests, tenant isolation tests | Production storage, encryption and key custody | Required |
| R3 MAX integration | Contract/schema and failure-mode tests | Approved contracts and scoped credentials | Required |
| R4 Rights | Rights-state and withdrawal tests | Verified rights documents and permissions | Required per asset |
| R5 Operations | Health, readiness, audit, backup/restore and incident tests | Operators, budget, monitoring and recovery custody | Required |
| R6 Real-user pilot | End-to-end tests, abuse and access tests | Pilot authorization, terms, privacy and support | Required |
| R7 Commercial activation | Payment/ledger reconciliation tests | Separate business, finance, tax and legal approval | Out of scope for no-payments release |

## No-payments pilot definition

A candidate pilot may allow authorized users to authenticate, create and review synthetic or rights-cleared projects, produce and manage authorized media, and test private listening/delivery only after R1–R6 are evidenced.

It must not:
- charge users;
- issue invoices or settle royalties;
- expose unreviewed media;
- infer or grant rights from upload;
- activate a disabled provider adapter;
- expose local synthetic role credentials as real identity;
- claim production readiness from a passing CI workflow.

## Definition of done for WP010

- CI runs Node 24 tests and canonical asset build on pull requests and pushes.
- CI validates the exact canonical asset inventory and manifest.
- The no-payments boundary is documented and tested.
- Every external dependency has an explicit contract and fail-closed behavior.
- A commit-specific evidence report records pass/fail/blocked states.
- Human-required gates remain visible and cannot be bypassed by an automated green check.

## Current blockers

The repository evidence does not establish production Cloudflare resources, a qualified private `PLATFORM` backend, production identity, storage/key custody, provider tenancy, real cleared media, rights agreements, operational ownership or a real-user pilot approval. Those remain blocked pending the relevant human/external evidence.
