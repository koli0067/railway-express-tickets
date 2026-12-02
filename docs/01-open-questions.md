# 01 — Open questions (v1)

| Field | Value |
| --- | --- |
| Stage | 01 — Requirements baseline |
| Status | Non-blocking for Stage 01; each item has a decision-by stage |
| Source of truth | Resolved decisions live in `docs/01-requirements.md`. This file records only unresolved items. Do not duplicate requirement text here. |

These questions do not change the locked v1 scope. Each has a working assumption so engineering can proceed without inventing real data or integrations.

| ID | Open question | Why it matters | Decision needed before | Working assumption | Linked item |
| --- | --- | --- | --- | --- | --- |
| OQ-01 | Which payment provider and environment (sandbox/live) will be used? | Determines the real adapter, completion callback, and deployment secrets. | Payment adapter implementation | `PaymentGateway` interface + deterministic mock adapter; no live keys or provider-specific calls in the repo. | FR-05, A2 |
| OQ-02 | Which email provider and verified sender address will be used? | Determines production delivery and domain verification. | Production deployment | `EmailSender` interface + console/mock adapter locally; no live credentials in the repo. | FR-06, A2 |
| OQ-03 | Database-backed sessions or signed-cookie JWT sessions? | Affects revocation, storage, and cookie design. | Auth implementation | Database-backed sessions with httpOnly cookie for simple revocation. | FR-01, A3 |
| OQ-04 | What station naming convention and display timezone should the UI use? | Affects seed data, search, and readability. | Seed data + UI implementation | Fictional station codes with UTC storage; display formatted from UTC. | FR-02, FR-03, A7 |
| OQ-05 | How is the first Admin/Operator account created? | Prevents a public privilege-escalation path. | Admin/Operator implementation | Manual controlled seed script; no public role-selection endpoint. | FR-09, A4 |
| OQ-06 | Confirm currency code for money display. | Affects formatting and rounding. | Money formatting implementation | INR minor units by default, overridable by environment. | A9 |

## Resolution log

| ID | Decision | Date | Recorded in |
| --- | --- | --- | --- |
| OQ-07 | No seat hold and no expiry. Confirm on payment completion using current availability; first atomic confirmation wins. If seats are taken, mark `MANUAL_REFUND_REQUIRED` and handle refund out-of-band; no automatic refund in v1. | 2026-11-30 | `01-requirements.md` (D2, D5, A5, A6, FR-04, FR-05) and `02-*` docs |
