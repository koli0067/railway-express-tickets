# 03 — Architecture, data model & API contract (v1)

| Field | Value |
| --- | --- |
| Stage | 03 — Architecture / data / API |
| Status | Planning only; derived from `01-requirements.md` and `02-*.md` |
| Source of truth | Requirements stay in `01-requirements.md`; rules stay in `02-business-rules.md`. This file owns collection, index, and API design only. |

## 1. Architecture constraints

- One Next.js App Router app; all APIs are Route Handlers under `/app/api`. No Express server, microservices, or separate API process (D1, D2).
- MongoDB via Mongoose; cached client for serverless; configuration via environment variables (A8, NFR-01).
- Payment and email sit behind adapter interfaces with deterministic mocks; no live provider details (A2, OQ-01, OQ-02).
- No seat hold: availability is shown at search and re-checked at payment completion via atomic conditional confirmation (BR-05, BR-06).

## 2. MongoDB collections and indexes

| Collection | Key fields | Indexes | Notes |
| --- | --- | --- | --- |
| `users` | `_id`, `email` (unique, lowercased), `passwordHash`, `role` enum `passenger|admin|operator`, `createdAt`, `updatedAt` | unique `email`; `role` | Signup always creates `passenger` (BR-01). |
| `sessions`* | `_id`, `tokenHash` (hash of cookie value), `userId`, `expiresAt`, `createdAt` | unique `tokenHash`; `userId`; TTL `expiresAt` | DB-backed session assumption (OQ-03). Remove if OQ-03 changes to JWT. |
| `trains` | `_id`, `code` unique (fictional), `origin`, `destination`, `departureAt` (UTC), `arrivalAt` (UTC), `fareMinor`, `currency`, `totalSeats` 1..100, `confirmedSeats` default 0 | unique `code`; `{ origin, destination, departureAt }`; `{ departureAt }` | `availableSeats = totalSeats - confirmedSeats`. Validate `confirmedSeats <= totalSeats` (BR-02, BR-05, BR-11). |
| `bookings` | `_id`, `reference` unique, `userId`, `trainId`, `quantity` >= 1, `amountMinor`, `currency`, `status` enum `PENDING_PAYMENT|CONFIRMED|MANUAL_REFUND_REQUIRED`, `idempotencyKey` unique, `paymentRef` optional, `createdAt`, `confirmedAt`, `updatedAt` | unique `reference`; unique `idempotencyKey`; `{ userId, createdAt: -1 }`; `{ trainId, status, createdAt: -1 }` | `amountMinor` fixed at initiation. `MANUAL_REFUND_REQUIRED` is the manual-refund flag; no auto-refund (BR-08, BR-09). |

`*` `sessions` depends on unresolved OQ-03.

## 3. Integrity and concurrency

- Confirmation uses a short MongoDB transaction: conditionally increment `trains.confirmedSeats` where `confirmedSeats + quantity <= totalSeats`, then set the booking to `CONFIRMED`. First successful transaction wins (BR-06).
- If the condition fails, set the booking to `MANUAL_REFUND_REQUIRED`. Admin handles refund out-of-band; no automatic refund (BR-09).
- Unique `idempotencyKey` makes payment completion callbacks idempotent; duplicates return current status without reconfirming (BR-07).
- Money is integer minor units; `amountMinor = fareMinor × quantity` (A9, BR-07).
- Max 100 seats is enforced by schema validation and the conditional update (BR-02).

## 4. Next.js monolithic API contracts

All routes are Route Handlers. “Auth” means a validated `sessions` cookie; role is read server-side.

| Method | Path | Auth / role | Request | Success | Errors / notes |
| --- | --- | --- | --- | --- | --- |
| `POST` | `/api/auth/signup` | Public | `{ email, password }` | `201 { userId, role: "passenger" }` + session cookie | `400` invalid, `409` duplicate |
| `POST` | `/api/auth/login` | Public | `{ email, password }` | `200 { userId, role }` + session cookie | `401` invalid |
| `POST` | `/api/auth/logout` | Auth | — | `204` | clears session |
| `GET` | `/api/trains/search?origin=&destination=&date=` | Passenger | query params | `200` train list with `availableSeats` | `400` invalid query; bounded results |
| `POST` | `/api/admin/trains` | Admin | train fields incl. `totalSeats` | `201` train | `400` validation; `403` wrong role |
| `PATCH` | `/api/admin/trains/:id` | Admin | partial train fields | `200` train | `400` if below `confirmedSeats` or above 100 |
| `POST` | `/api/bookings` | Passenger | `{ trainId, quantity }` | `201 { reference, status: "PENDING_PAYMENT", amountMinor, idempotencyKey }` | `400` invalid quantity; no seat hold |
| `POST` | `/api/payments/complete` | Callback token | `{ idempotencyKey, paymentRef, outcome: "success" }` | `200 { reference, status }` | dedupe by key; no seats → `MANUAL_REFUND_REQUIRED` |
| `GET` | `/api/bookings` | Auth, role-scoped | optional `trainId`, `date` | `200` bookings | Passenger own; Admin/Operator all |
| `GET` | `/api/bookings/:reference` | Auth, role-scoped | — | `200` booking | `404` if not allowed |
| `GET` | `/api/operator/manifest?trainId=&date=` | Operator | query params | `200` manifest rows | no cancel action |
| `GET` | `/api/health` | Public | — | `200 { status: "ok" }` | — |

Payment initiation happens inside `POST /api/bookings`; completion is handled by `/api/payments/complete` (OQ-01 adapter). Email is sent after confirmation via the email adapter (OQ-02).

## 5. Booking and payment sequence

```mermaid
sequenceDiagram
  participant P as Passenger
  participant A as Next.js API
  participant DB as MongoDB
  participant PAY as Payment Adapter
  participant MAIL as Email Adapter
  participant ADM as Admin

  P->>A: POST /api/bookings (trainId, quantity)
  A->>DB: Read fare; create PENDING_PAYMENT + idempotencyKey
  A->>PAY: Initiate payment(amountMinor)
  PAY-->>A: paymentRef
  A-->>P: 201 PENDING_PAYMENT

  PAY->>A: POST /api/payments/complete (idempotencyKey, success)
  Note over A,DB: Duplicate callbacks are ignored via unique idempotencyKey
  A->>DB: Transaction: conditional seat increment + confirm
  alt seats available
    DB-->>A: confirmed
    A->>MAIL: Send confirmation (best-effort)
    MAIL-->>A: delivered / failed
    A-->>PAY: ack CONFIRMED
  else seats taken
    DB-->>A: condition failed
    A->>DB: Set status MANUAL_REFUND_REQUIRED
    A->>ADM: Surface manual-refund flag
    A-->>PAY: ack MANUAL_REFUND_REQUIRED
  end
```

## 6. Open items affecting this stage

- OQ-01/OQ-02: adapter implementations and production credentials; design stays provider-agnostic.
- OQ-03: `sessions` assumes DB-backed sessions; JWT would replace that collection.
- OQ-04/OQ-06: station naming, display timezone, and currency code are formatting assumptions only.
- OQ-05: first Admin/Operator comes from a controlled seed script, not a public route.
