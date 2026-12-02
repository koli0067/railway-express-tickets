# 02 — User flows (v1)

| Field | Value |
| --- | --- |
| Stage | 02 — User flows & business rules |
| Status | Derived from `docs/01-requirements.md` |
| Source of truth | Requirements stay in `01-requirements.md`. This file describes sequences only; enforceable rules are in `02-business-rules.md`. |

Implementation context: one monolithic Next.js App Router app (Route Handlers) with MongoDB/Mongoose; no microservices (D1, D2).

## Actors

Passenger, Admin, Operator. All sign in through the same account flow; privileged roles are not self-selected.

## Flow 1 — Account access and role gate (FR-01, FR-09)

```mermaid
flowchart TD
  S[Signup] --> S1[Hash password<br/>role = Passenger]
  L[Login] --> L1[Verify password]
  S1 --> C[DB-backed session<br/>httpOnly cookie]
  L1 --> C
  C --> R{Role}
  R -->|Passenger| P[Search, book, pay<br/>own bookings]
  R -->|Admin| A[Manage trains<br/>view all bookings]
  R -->|Operator| O[View all bookings<br/>manifest]
  R -->|Unknown| D[Deny by default]
```

Admin/Operator accounts come from a controlled seed action (OQ-05 working assumption), not public signup.

## Flow 2 — Admin manages train inventory (FR-02)

```mermaid
flowchart TD
  A[Admin train form] --> B[Enter fictional details<br/>seats 1 to 100]
  B --> C{Valid seats and edit limits?}
  C -->|No| X[Reject; no persistence]
  C -->|Yes| Y[Save train to MongoDB]
  Y --> Z[Searchable immediately]
```

Rules applied: BR-02, BR-11.

## Flow 3 — Passenger search, payment and confirmation (FR-03, FR-04, FR-05, FR-06)

```mermaid
flowchart TD
  A[Search origin, destination, date] --> B[MongoDB results<br/>fare + available seats]
  B --> C[Select train and quantity]
  C --> D[Initiate payment<br/>PENDING_PAYMENT, no seat hold]
  D --> E[Payment completion callback<br/>idempotency key]
  E --> F{Seats available now?}
  F -->|Yes| G[Atomic confirm<br/>first success wins]
  F -->|No| H[MANUAL_REFUND_REQUIRED<br/>no automatic refund]
  G --> I[CONFIRMED]
  I --> J[Send confirmation email<br/>best-effort]
  J --> K{Delivered?}
  K -->|No| L[Log + surface to Admin<br/>stay CONFIRMED]
  K -->|Yes| M[Done]
  H --> N[Admin handles refund out-of-band]
  I --> O[No cancel, waitlist, seat class or per-person limit]
```

No hold and no expiry; duplicate callbacks cannot double-confirm (BR-06, BR-07).

## Flow 4 — View bookings and manifest (FR-07, FR-08)

```mermaid
flowchart TD
  A[Authenticated user] --> B{Role}
  B -->|Passenger| C[Own bookings]
  B -->|Admin| D[All bookings]
  B -->|Operator| E[All bookings + train/date filter]
  E --> F[Manifest: reference, name, qty, status<br/>including MANUAL_REFUND_REQUIRED<br/>no cancel action]
```

## Error paths

- Invalid input → error; no state change.
- Any positive quantity allowed; final capacity is decided at payment completion.
- Seats unavailable at payment completion → `MANUAL_REFUND_REQUIRED`; no automatic refund.
- Email failure → logged; booking stays confirmed.
