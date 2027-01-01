# WP-REAL-USER-009 — Professional Production Engine & DAW Interoperability

**Repository:** `openportalmax1/max-music-inc`  
**Implementation branch:** `feat/wp009-production-interchange-contract`  
**Baseline:** `coderabbit/music-enterprise-discovery/7cf246b8`  
**Status:** Contract, schema and local validator implementation proposed; external DAW adapters and runtime integration are not implemented.

## 1. Decision

MAX Music will be a **DAW-interoperable production enterprise**, not a premature clone of every mature audio engine. Professional DAWs remain responsible for their native recording, DSP, editing, plugin, automation and rendering functions. MAX Music owns the production workflow around them: project authority, task coordination, media custody, revisions, producer/reviewer separation, deliverable acceptance and controlled catalogue handoff.

This preserves the existing Studio domain model and gives MAX Music a path to support multiple professional engines without binding the enterprise to one vendor.

## 2. Interchange boundary

The v1 boundary is a portable package manifest plus referenced media files. It is not a promise that a DAW-native project can be reconstructed from a manifest.

Supported v1 package content:
- Audio: WAV, BWF, AIFF, AIF, FLAC.
- MIDI: Standard MIDI file (.mid/.midi).
- Session interchange references: AAF and OMF.
- Audio roles: source, take, stem, mix, master, reference.
- Session metadata: name, sample rate, bit depth, optional tempo and time signature.
- Provenance: package creator and creation timestamp.
- Asset integrity: SHA-256 digest, byte size and package-relative path.

AAF/OMF and native project files can omit or transform proprietary plugin assignments, parameters, routing, automation, markers or other DAW-specific state. Avid's documentation explicitly notes that some information is not retained in AAF/OMF export; MAX Music must therefore record an interchange-loss report and require operator confirmation for lossy handoffs. See [Avid AAF/OMF export limitations](https://apps.avid.com/ProToolsHelp/versioncurrent/enu/Content/Pro%20Tools%20Reference%20Guide/Part3_Sessions_Projects_Tracks/Exporting_Pro_Tools_Tracks_as_AAF_or_OMF.htm).

## 3. Contract files

- Runtime metadata validator: `src/studio/interchange.js`
- JSON Schema: `contracts/max-music-production-package.schema.json`
- Unit tests: `test/studio-interchange.test.js`

The validator is deliberately metadata-only. It does not read media bytes, compute the declared digest, scan malware, verify rights, resolve DAW project dependencies or prove that a file is playable. Those checks belong to the authenticated ingestion/storage pipeline and DAW adapter.

## 4. Adapter interface

Each future provider adapter must implement the following logical operations behind a provider-neutral interface:

| Operation | Input | Output | Required controls |
|---|---|---|---|
| `inspectPackage` | package manifest + authorized media references | compatibility report | no write; bounded parse; dependency/loss report |
| `importAssets` | approved package + target project/revision | import receipt | scoped project, integrity, media rights and idempotency |
| `exportPackage` | project/session reference + requested deliverables | manifest + media references | source revision pinned; format profile; provenance |
| `renderDeliverables` | approved render plan | mix/stem/master receipts | engine/provider identity, settings, render hash |
| `validateRoundTrip` | source and re-imported package | fidelity report | compare media hashes, timing, channel layout and metadata |
| `cancelOperation` | operation ID | cancellation result | safe cancellation; no false success |

Adapters must not accept raw provider credentials from end users. Provider credentials and service access belong in a server-side secret boundary. No provider should receive more project/media data than its scoped task requires.

## 5. MAX Studio workflow integration

The existing workflow remains authoritative:
1. Artist project brief is created under a valid mandate and affiliation.
2. Producer task/job is assigned and accepted.
3. DAW adapter imports only approved assets into the matching project revision.
4. Producer exports a package against that exact revision.
5. MAX validates package metadata, verifies actual bytes and records an immutable asset manifest.
6. Producer creates a Studio take/deliverable referencing the imported/exported asset IDs.
7. An independent reviewer accepts the pinned deliverable.
8. Editor handoff admits only accepted, intact and metadata-valid content into a restricted catalogue candidate.
9. Rights review and release authorization remain separate human/policy gates.

No DAW adapter may bypass `production.deliverable`, independent reviewer acceptance or `handoff.admit`.

## 6. Identity, BEEMAX and governance integration

- **BEEMAX** receives natural-language intent, explains the plan and orchestrates only typed adapter operations. End users do not need to know adapter/module names or special syntax.
- **ICV** authenticates identity continuity and validates issuer, subject, tenant, role, scope, expiry and revocation.
- **ICVS** evaluates policy, controls execution, enforces approvals and records oversight evidence. ICV identity authority and ICVS execution governance remain distinct.
- **MAX Solver / deterministic validation** checks schema, hash, project/revision binding, role separation, asset scope and state transitions.

The contract does not claim that these external services are integrated. Their signed identity and policy decision contracts must be completed before production use.

## 7. Security and data rules

- Reject absolute paths, traversal paths, duplicate asset IDs, unsupported formats and malformed hashes.
- Verify actual media bytes against SHA-256 during ingestion; never trust a manifest's hash claim alone.
- Enforce tenant/project authorization before reading, uploading, importing or exporting media.
- Use signed, short-lived, audience-bound service assertions for provider calls; do not pass user bearer tokens to DAWs/providers.
- Require idempotency keys for import/export/render jobs; retries must not create duplicate takes or deliverables.
- Keep raw audio, provider tokens and personal data out of logs.
- Store audit records for actor, authority, project/revision, provider, operation, assets, hash, result and timestamps.
- Retain the payment exclusion policy across API, UI, background jobs and admin paths.

## 8. Error model

Adapters return stable machine-readable outcomes:
- `INVALID_PACKAGE` — manifest or schema invalid.
- `UNSUPPORTED_FORMAT` — format not supported by selected adapter.
- `DEPENDENCY_MISSING` — required media/plugin/asset unavailable.
- `INTERCHANGE_LOSS` — project metadata or behavior will not survive conversion.
- `AUTHORIZATION_DENIED` — identity or scope check failed.
- `POLICY_REVIEW_REQUIRED` — human or ICVS approval required.
- `STALE_PROJECT_REVISION` — package does not match the current Studio brief revision.
- `INTEGRITY_MISMATCH` — media bytes differ from declared digest.
- `PROVIDER_UNAVAILABLE` — provider could not complete operation.
- `OPERATION_INDETERMINATE` — outcome uncertain; reconcile before retry.

Never translate timeout/unknown outcomes into success. Reconcile by idempotency key and provider operation ID.

## 9. Required acceptance tests

The initial validator tests cover:
- valid WAV package acceptance;
- schema-version rejection;
- path traversal and absolute-path rejection;
- duplicate asset IDs and malformed SHA-256 rejection;
- unsupported sample-rate and bit-depth rejection;
- MIDI and AAF/OMF reference validation;
- structured assertion failure.

Before an external adapter is enabled, add contract tests for:
- byte-level digest verification and malware scan;
- tenant/project/revision authorization;
- stale package rejection;
- adapter idempotency and retry reconciliation;
- import/export round-trip fidelity;
- missing media/plugin dependency reporting;
- explicit lossy AAF/OMF handoff acknowledgment;
- provider outage and indeterminate operation recovery;
- audit reconstruction and payment-path denial.

## 10. Provider rollout sequence

1. **Provider-neutral package contract** — this WP.
2. **File/media validation and storage adapter** — actual bytes, scanning, checksums, storage ACLs.
3. **First DAW connector** — select based on pilot producers, supported operating systems, licensing and workflow demand.
4. **Round-trip benchmark** — representative multitrack audio, MIDI, stems and session references.
5. **Second provider** — prove the abstraction is genuinely provider-neutral.
6. **BEEMAX + ICV + ICVS integration** — only after signed identity and policy contracts are implemented and tested.
7. **Controlled real-user pilot** — synthetic/test media first, payments disabled.

Do not select a vendor solely by market share. Run a producer workflow study and consider licensing, API availability, operating-system support, file interchange, plugin dependencies, cost and user demand.

## 11. Completion status

| Deliverable | Status |
|---|---|
| Provider-neutral interchange contract | Specified |
| JSON Schema v1 | Added |
| Metadata validator | Added |
| Unit tests | Added; execution pending |\n| Node 24 GitHub Actions validation workflow | Added; no workflow run is visible yet |
| Existing Studio workflow boundary | Mapped |
| BEEMAX/ICV/ICVS responsibility split | Specified |
| External DAW connector | Not implemented |
| Actual media-byte verification/storage integration | Not implemented |
| Real DAW round-trip test | Not run |
| Production deployment | Not performed |

**Disposition:** WP-REAL-USER-009 is complete as a first implementation increment: a provider-neutral interchange contract, schema, metadata validator and test suite have been added on a dedicated branch. It is not a completed professional audio engine or production DAW integration. Merge and enablement require CI passing, review, actual media-byte verification and a selected DAW pilot.
