# Project memory

## Product intent & audience

- Customer/client management app (credit accounts context).
- Tracks each client's outstanding balance (saldo devedor), credit limit, and payment status.
- User communicates in Portuguese; product labels/flows use Brazilian Portuguese and BRL formatting.

## Brand personality & voice

- Functional, direct, production-oriented admin tool voice.
- Explanations favor concrete references to files, fields, and behaviors over abstract language.

## Visual design & UX direction

- Stack: Vite + React (JSX), Tailwind CSS, Lucide React icons.
- Import via `@/` path alias → `src/`.
- UI exposes a clients table plus detail/modal views; monetary values stored raw and formatted to BRL only at display time.
- Credit availability is computed on the fly (creditLimit − balance) in the modal, not persisted.

## Decisions, constraints & rationale

- State is a single in-memory `clients` array initialized in `src/App.tsx` with sample data; no backend/persistence yet.
- Client type lives in `src/lib/clients.ts`: `{ id, name, phone, balance, creditLimit, status }`.
- New clients always created with `balance: 0`; form does not set balance.
- Edit/update only touches `name`, `phone`, `creditLimit`; `balance` is immutable through the form, so edits preserve existing debt.
- `status` is a fixed string; no rule recalculates it from `balance` yet.
- Money currently stored as JS number (float). Known migration target: integer cents when moving to a real database.

## Open questions & assumptions

- No transaction/payment/sale mechanism exists to mutate `balance`; how should balance changes be introduced?
- Should `status` be derived from `balance` vs. `creditLimit` (or payment dates) instead of being manual/fixed?
- Persistence and backend are out of scope for now, assumed pending.
- Currency precision strategy (integer cents) assumed for future DB migration only.