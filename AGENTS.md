# Project Rules — Railway Express Tickets

- Monorepo folders: `api/` (backend), `web/` (frontend), `docs/` (documentation & diagrams).
- Maximum 100 seats per train.
- No seat hold (`first payment wins`).
- Failed seat claim after payment sets status to `MANUAL_REFUND_REQUIRED` (no automatic refund).
- Roles: `Passenger`, `Operator`, `Admin`.