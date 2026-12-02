# 02 — Business rules (v1)

| Field | Value |
| --- | --- |
| Stage | 02 — User flows & business rules |
| Status | Derived from `docs/01-requirements.md` |
| Source of truth | Requirements stay in `01-requirements.md`; sequences stay in `02-user-flows.md`. This file owns enforceable rules only. |

## Implementation context

Single monolithic Next.js app (App Router + Route Handlers) using MongoDB/Mongoose; no microservices (D1, D2).

## Rules

| ID | Rule | Linked item |
| --- | --- | --- |
| BR-01 | Roles are fixed to Passenger, Admin, Operator. Signup always creates Passenger; privileged roles are assigned only by a controlled seed/admin action. Deny by default. | FR-09, A4, OQ-05* |
| BR-02 | Each train has `1 <= totalSeats <= 100`. Enforced at validation and persistence. | FR-02, NFR-03 |
| BR-03 | v1 excludes cancellation, automatic refund, waitlist, seat classes, and per-person ticket limits. `MANUAL_REFUND_REQUIRED` is a record only; no automated refund integration. | D5, A5, A6 |
| BR-04 | Booking quantity is an integer `>= 1`; multiple bookings per person are allowed. Capacity is checked at payment completion, not at selection. | FR-04, A5 |
| BR-05 | Available seats = `totalSeats - CONFIRMED seats`. No holds exist, so pending payments do not affect availability. | FR-03, FR-04 |
| BR-06 | No seat reservation is created. Confirmation is one atomic conditional update; first success gets seats, others are marked `MANUAL_REFUND_REQUIRED`. | FR-04, NFR-03 |
| BR-07 | Amount = integer fare (minor units) × quantity. Idempotency key on payment completion prevents duplicate confirm/charge. | FR-05, A9 |
| BR-08 | States are `PENDING_PAYMENT → CONFIRMED` or `PENDING_PAYMENT → MANUAL_REFUND_REQUIRED`. No `EXPIRED`, `CANCELLED`, or automatic `REFUNDED` state. `CONFIRMED` is terminal. | FR-05, A6 |
| BR-09 | If seats are unavailable at payment completion, mark `MANUAL_REFUND_REQUIRED`; Admin handles refund out-of-band. No automatic refund in v1. | D5, A6 |
| BR-10 | Confirmation email is best-effort after confirmation; delivery failure is logged and surfaced to Admin, and never changes booking state. | FR-06 |
| BR-11 | Editing a train cannot set `totalSeats` below `CONFIRMED` seats or above 100. Fare changes apply only to future bookings; confirmed amounts are immutable. | FR-02, FR-05 |
| BR-12 | All trains, stations, times, and fares are fictional and Admin-created. No external railway data or API is used. | A1 |
| BR-13 | Times are stored in UTC; display formatting follows the OQ-04 working assumption until confirmed. | A7, OQ-04* |
| BR-14 | Money uses integer minor units; currency code comes from the environment (default INR). | A9, OQ-06* |

## Booking state and seat accounting

```mermaid
flowchart TD
  A[Available = totalSeats - CONFIRMED seats] --> B[Payment completes]
  B --> C{Seats available at atomic confirm?}
  C -->|Yes, first wins| D[CONFIRMED terminal]
  C -->|No| E[MANUAL_REFUND_REQUIRED]
  E --> F[No automatic refund; Admin handles out-of-band]
  D --> G[No cancel, waitlist, seat class or auto refund]
```

## Working assumptions carried forward

Items marked `*` are still open in `docs/01-open-questions.md`. No selection was received, so Stage 02 keeps the Stage 01 working assumptions. OQ-07 is resolved and removed; see the resolution log in `01-open-questions.md`.

| OQ | Working assumption used here |
| --- | --- |
| OQ-03 | DB-backed sessions with httpOnly cookie (revocable). |
| OQ-05 | Manual controlled seed script for first Admin/Operator. |
| OQ-04 | Fictional station codes; UTC storage, formatted display. |
| OQ-06 | INR minor units by default, env-overridable. |

OQ-01 and OQ-02 remain provider-agnostic; no real payment/email provider details are assumed (A2).
