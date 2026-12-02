# 01 — Requirements (v1)

| Field | Value |
| --- | --- |
| Stage | 01 — Requirements baseline |
| Status | Accepted input from project owner |
| Source of truth | This file. Open items are tracked only in `docs/01-open-questions.md`. |
| Scope | Simple-to-medium, Vercel-ready Railway Ticket Booking System |

## 1. Product goal

Build a realistic, maintainable full-stack ticket booking system that runs locally and deploys simply to Vercel. All railway data is fictional and stored in our own MongoDB database. No real railway schedules, APIs, credentials, or provider-specific integrations are invented in this repository.

## 2. Locked v1 decisions

| ID | Decision | Detail |
| --- | --- | --- |
| D1 | Stack | Next.js (App Router) + TypeScript + Tailwind CSS + MongoDB/Mongoose. |
| D2 | Architecture | Monolithic Next.js app with Route Handlers only; no Express service, microservices, or separate API layer. |
| D3 | Delivery target | Vercel-ready serverless app; local development via environment variables and a MongoDB connection string. |
| D4 | MVP capabilities | Train search, booking, user accounts, payments, and booking confirmation email. |
| D5 | Exclusions | No cancellation, no automatic refund (manual-refund marking only), no waitlist, no seat classes, max 100 seats per train, no per-person ticket limit. |
| D6 | Roles | Exactly three: Passenger, Admin, Operator. |

## 3. Labeled assumptions

These are working assumptions, not invented facts. They allow planning to continue without blocking on unanswered questions.

| ID | Assumption |
| --- | --- |
| A1 | All stations, trains, times, fares, and availability are fictional sample data created by Admin. We do not connect to any real railway system. |
| A2 | Payments and email are in scope as capabilities, but the repository contains provider-agnostic adapters, including payment completion callbacks, plus deterministic mock adapters for development and tests. No live keys, endpoints, or real provider API details are committed. Provider selection is tracked as an open question. |
| A3 | Authentication is email + password with hashed passwords and an httpOnly session cookie. No OAuth/SSO in v1. |
| A4 | Admin and Operator roles are assigned only through a controlled seed/admin action. Passengers cannot self-promote. |
| A5 | "No per-person ticket limit" means a Passenger may book any positive quantity and may create multiple bookings. Final capacity is checked at payment completion. |
| A6 | "No automatic refund" applies after payment. If payment completes but seats are unavailable, the booking is marked `MANUAL_REFUND_REQUIRED` for out-of-band handling; no confirmed ticket is created. |
| A7 | Times are stored in UTC and formatted for display. Exact station naming/timezone convention is an open question. |
| A8 | A MongoDB Atlas-compatible connection string is used; the Mongo client is cached for serverless reuse. |
| A9 | Money is stored as an integer amount in minor currency units. Currency code defaults to INR and is configurable by environment. |

## 4. Functional requirements

| ID | Requirement | Acceptance criteria | Roles |
| --- | --- | --- | --- |
| FR-01 | User accounts | Passenger can sign up, log in, and log out. Passwords are hashed. Sessions use httpOnly cookies. Protected pages and route handlers deny unauthenticated access. | Passenger, Admin, Operator |
| FR-02 | Train inventory | Admin can create and edit trains with origin, destination, departure, arrival, fare, and total seats. `totalSeats` must be between 1 and 100 inclusive. Data is fictional only. | Admin |
| FR-03 | Train search | Passenger can search by origin, destination, and date. Results show fare and available seats (`totalSeats - confirmed seats`), sourced only from MongoDB. | Passenger |
| FR-04 | Booking creation | Passenger selects a train and quantity. No seat hold is created. Final availability is checked at payment completion; no waitlist. A booking reference is generated. | Passenger |
| FR-05 | Payment and confirmation | Booking starts as `PENDING_PAYMENT` with no inventory effect. On payment completion, an atomic conditional confirmation allocates seats to the first successful booking; others are marked `MANUAL_REFUND_REQUIRED`. Amount is `fare × quantity`; idempotency keys prevent duplicate charge/confirmation. No automatic refund. | Passenger |
| FR-06 | Confirmation email | After confirmation, a confirmation email is sent with booking reference, train, quantity, and total. Delivery is best-effort after confirmation: a delivery failure is logged and surfaced to Admin, and never reverses a confirmed booking. | System |
| FR-07 | View bookings | Passenger sees only their own bookings. Admin sees all bookings. Operator sees all bookings and can filter by train/date. | Passenger, Admin, Operator |
| FR-08 | Operator manifest | Operator can view a per-train/date manifest: booking references, passenger names, quantities, and booking status including `MANUAL_REFUND_REQUIRED`. No cancellation action is provided. | Operator |
| FR-09 | Role enforcement | Every protected page and route handler checks role server-side. Unknown or missing role is denied by default. | All |

## 5. Non-functional requirements

| ID | Requirement |
| --- | --- |
| NFR-01 | Vercel-ready: monolithic Next.js Route Handlers only, no long-lived in-memory state, cached Mongo client, all configuration via environment variables. |
| NFR-02 | Security: input validation on all inputs, hashed passwords, httpOnly/Secure/SameSite cookies, no secrets in the repo, basic rate limiting on auth and booking endpoints, least-privilege DB credentials. |
| NFR-03 | Integrity: max 100 seats enforced in both schema and application; atomic conditional confirmation; unique booking reference; integer minor-unit money amounts. |
| NFR-04 | Observability: structured server logs without secrets or payment data; a simple health endpoint. |
| NFR-05 | Testing: unit and integration tests use mock payment/email adapters; CI must not require live services. |
| NFR-06 | Accessibility: labelled forms, keyboard navigation, and readable contrast for core flows. |
| NFR-07 | Performance: indexed search fields (`origin`, `destination`, `date`) and booking lookup fields; bounded search result lists. |

## 6. Explicitly out of scope for v1

- Ticket cancellation, automatic refunds, waitlists, seat classes, and per-person ticket limits. `MANUAL_REFUND_REQUIRED` is a record only, not an automated refund workflow.
- Real railway schedules, live availability, station masters, or external railway APIs.
- Real payment/email credentials, live provider calls, or invented provider API details in the repository.
- Any role beyond Passenger, Admin, and Operator.

## 7. v1 definition of done

- All FR acceptance criteria pass with mock payment and email adapters.
- A full flow works locally: signup → search → pay (mock) → confirm if seats are available, otherwise `MANUAL_REFUND_REQUIRED` → email (mock) → view booking.
- Vercel production build succeeds using only documented environment variables.
- Role checks are verified server-side, not only in the UI.
- `docs/` contains no duplicate requirement source.
