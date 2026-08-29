# Fail fast when required environment variables are missing
<!-- label: agent:ready -->

**Context.** The server reads `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `JWT_KEY`, `BASE_URL`, `CLIENT_URL` and `PORT`. Today a missing one surfaces as a confusing runtime error much later, often as a database or JWT failure that points at the wrong thing.

**Task.** On boot, check the required set. If any are missing, log a single clear message naming every missing variable — not just the first — and exit non-zero. Point the reader at `.env.example`.

**Done when.**
- Starting with an incomplete `.env` prints all missing names and exits non-zero.
- Starting with a complete `.env` behaves exactly as before.
- `pnpm test` passes.

**Start in.** `index.js`.

**Out of scope.** Validating the *values* of the variables. Presence only.
