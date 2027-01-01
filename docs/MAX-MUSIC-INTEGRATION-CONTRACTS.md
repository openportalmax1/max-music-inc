# MAX MUSIC INC. — MAX// Integration Contracts
**WP004 deliverable** · Target contracts and current boundaries · 2027-01-01

## 1. Integration rule

MAX Music is a distinct enterprise. Shared MAX// capabilities are accessed only through approved, versioned interfaces. A common ecosystem does not imply shared identity, database, storage, customer records, credentials, financial ledger or intellectual property.

The current README states there is no dependency on MAX-PORTAL, Portal-OS1 or MAX customer data. Existing institution adapters are blocked and require evidence before invocation. This is the baseline to preserve.

## 2. Candidate integration surfaces

| MAX// capability | Potential MAX Music use | Contract required | Current status |
|---|---|---|---|
| MAX identity / ICV | Federated identity assertion and scoped role mapping | Issuer, audience, subject, tenant, claims, token lifetime, revocation, audit and key rotation | No verified provider contract |
| MAX governance | Policy and approval evidence | Policy version, decision ID, authority, scope, provenance and appeal/revocation | No verified provider contract |
| MAX memory/provenance | Enterprise decision provenance, not raw listener or rights data | Data classification, source lineage, retention, deletion and access boundary | No verified provider contract |
| MAX-LLM | Natural-language intent interpretation and workflow orchestration | Schema-bounded commands, no direct privileged mutation, audit, human approval and tenant scope | Proposed |
| MAX Deep Neural Network | Audio/content pattern recognition and recommendations | Model/data provenance, consent, evaluation, output confidence and rights restrictions | Proposed |
| MAX Solver | Deterministic validation of financial splits, quotas and policy invariants | Versioned input/output schema, deterministic result and proof/receipt | Proposed |
| MAX Wallet | Potential settlement or payment account interface | Licensed provider, custody model, authorization, ledger, reversals and reconciliation | Not connected; payments disabled |
| MAX Internet | Potential discovery and distribution/commerce surface | Tenant, content rights, destination, publication approval and takedown | Not connected |
| Cloudflare | Worker delivery, private backend, media/object infrastructure | Account ownership, service identity, binding, secrets, network policy, budget and rollback | Worker config only; deployment unverified |
| GitHub / CodeRabbit | Source control, code review and CI | Repository ownership, branch policy, review rules, CI evidence and release authority | GitHub connected; CodeRabbit workflow not verified |

## 3. Minimum interface envelope

Every future cross-enterprise request must include:
- `contract_id` and semantic version.
- `request_id` and idempotency key.
- `source_enterprise` and `target_service`.
- Authenticated workload identity and tenant context.
- Explicit capability/action and resource scope.
- Data classification and minimum necessary payload.
- Policy/consent/rights reference where relevant.
- Issued-at, expiry and replay protection.
- Trace/correlation identifier.

Every response must include:
- `request_id`, `contract_id`, version and provider identity.
- Explicit success or refusal status.
- Result schema and resource scope.
- Evidence/provenance reference.
- Audit receipt and timestamp.
- Retryability and error class.
- Revocation/expiry semantics.

## 4. Security requirements

- No shared long-lived master credential.
- Workload identities are distinct from human identities.
- Tenant mapping is explicit and validated server-side.
- Fail closed on missing provider, expired identity, unknown contract or policy mismatch.
- Minimize fields and prohibit unrelated customer/artist/rights data export.
- Encrypt transport and sensitive data; rotate secrets and keys.
- Log decision metadata without secrets or unnecessary personal payload.
- Provide revocation, timeout, replay protection and incident containment.
- No LLM-generated output can independently approve rights, release, payment or legal status.
- MAX Solver may verify deterministic invariants but cannot substitute for legal evidence.

## 5. Proposed contracts

### Identity assertion
`max.identity.assertion/v1`: issuer, subject, audience, tenant, role/capabilities, auth strength, issued/expiry, key ID, revocation reference. MAX Music maps the assertion to its own local principal; it does not import the source identity database.

### Policy decision
`max.governance.decision/v1`: policy ID/version, decision, subject, action, resource, scope, evidence digest, approver, issued/expiry and revocation state.

### Intelligence proposal
`max.music.intelligence.proposal/v1`: tenant-scoped input references, model/version, proposal type, confidence, provenance, constraints and human review status. Proposal is non-authoritative.

### Deterministic verification
`max.music.solver.result/v1`: invariant set/version, canonical input digest, pass/fail, calculation/proof trace, solver version and timestamp.

### Finance handoff
`max.music.finance.instruction/v1`: approved agreement, verified payee, currency, amount, source usage/statement, authorization, idempotency and reversal link. This contract remains disabled until a payment/ledger provider and accounting controls are approved.

### Media entitlement
`max.music.media.entitlement/v1`: asset/version, release, territory, purpose, start/end, evidence digest, audience/tenant, revocation state and policy version.

## 6. Release gates

An integration may be enabled only after:
1. Named business and technical owner.
2. Approved contract and schema.
3. Verified provider identity and account ownership.
4. Threat model and data classification.
5. Test fixtures, negative tests and fail-closed behavior.
6. Audit and revocation evidence.
7. Budget/spend approval.
8. Staging qualification and rollback plan.
9. Human release authorization.

## 7. Current integration disposition

All MAX// integrations in this document are candidate interfaces except those already visible as local repository code. No claim is made that MAX identity, ICV, MAX-LLM, MAX Deep Neural Network, MAX Solver, MAX Wallet or MAX Internet is connected to MAX Music. No provider secret, customer data, production payment or public deployment should be introduced by documentation alone.
