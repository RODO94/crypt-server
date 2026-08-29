# AGENTS.md — crypt-server

REST API for **The Crypt**, a Warhammer wargaming group in Anstruther. Members
log armies, schedule and record battles (40K and Fantasy), and a ranking system
tracks armies across the group. Live at https://thecryptanstruther.com/

Paired with `crypt-client` (React/TS). The two repos are deployed separately and
share no code.

---

## The data rule — read this first

**Source code may leave this machine. Data about people may not.**

- Never read, copy, paste or summarise real user records, database dumps, or
  production logs. Not into a commit, not into a PR description, not into a
  test fixture.
- Test data is **generated**, never sampled from production. Anonymised
  production data is still production data.
- Credentials come from the environment. Never hardcode one, never print one,
  never add one to a fixture. `.env` is gitignored and must stay that way.
- The `users` table and anything touching it is sensitive by default.

If a task appears to require real data, stop and ask rather than improvising.

---

## Where work comes from

Issues on this repository labelled `agent:ready` are the queue. They carry a
file to start in and acceptance criteria you can check yourself. Issues
labelled `needs-decision` are never yours to pick up.

The issue text is versioned in `.github/agent-issues/`.

## Commands

```
pnpm install          # install dependencies
pnpm test             # node:test, runs test/**/*.test.js — must pass before any PR
pnpm start            # node index.js
pnpm migrate          # knex migrate:latest
pnpm rollback         # knex migrate:rollback
```

Copy `.env.example` to `.env` before running anything that touches the database.
There is **no linter configured** on this repo — match the surrounding style by
hand.

`pnpm test` is the verification gate. If it does not pass, the work is not done.

## Stack

Node.js, Express 4, MySQL via Knex, JWT auth (`jsonwebtoken`), bcryptjs for
password hashing, nodemailer for password-reset email. **CommonJS** (`require`),
not ESM. No TypeScript.

## Layout

```
index.js            Express setup, route mounting, server start
routes/             one router per resource
controllers/        route handlers and business logic
middleware/auth.js  headerAuth (JWT verify) and adminAuth (role === "admin")
database/db.js      the Knex instance — imported at module load
knexfile.js         connection config
migrations/         18 incremental schema migrations
seeds/              dev seed data
utils/              ArrayMethods (data shaping), Auth helpers
test/               node:test files, *.test.js
```

Data model: `users` (role: admin | user | deactivated), `armies` (40k |
fantasy, with an emblem), `emblems`, `combatants` (a participant slot, with a
`team_id` for multiplayer), `battles`, `rank` (historical entries per army; new
armies start at 30, movement is Elo-ish off the opponent's differential). Views:
`battle-view`, `rank_view`.

## Conventions

- Controllers export named route handlers; helpers stay private to the module
  unless something else needs them.
- Query with Knex's builder, not raw SQL, unless there is no alternative.
- Async handlers wrap their work in try/catch and respond with a status and a
  message — follow the shape already used in the file you are editing.
- Keep names action-oriented (`fetchUpcomingBattles`, `createNewRank`).

## Testing

`node:test` with `node:assert`. Put files in `test/`, named `*.test.js`.

- Test **pure functions**. Do not write tests that connect to a real database —
  there is no test database and CI has none.
- If the logic you need to test is buried in a controller, extract it to
  `utils/` and export it, then test it there. That refactor is welcome.
- Set any env vars the module needs at the top of the test file before
  requiring it.

## Do not touch without asking

- Existing files in `migrations/` — they have run in production. Add a new
  migration instead.
- `middleware/auth.js` and the JWT signing/verifying path.
- Password hashing and the reset-token flow in `users-controllers.js`.
- `.env`, `Procfile`, or anything about the Heroku deploy.

## Known traps

- **The ranking maths is not testable as written.** `battleResultFantasy`,
  `battleResultFortyK`, `rankChangeDraw`, `rankChangeWin` and `rankChangeLoss`
  are private consts inside `controllers/battles-controller.js` and are not
  exported. Extract before testing.
- `utils/ArrayMethods.js` is 763 lines and imports the database at module load,
  so requiring it in a test will try to construct a DB connection.
- `controllers/battles-controller.js` is 599 lines. Read the whole function you
  are changing before changing it.
- The client's API expectations are hand-maintained in
  `crypt-client/src/utils/*Requests.tsx`. Changing a response shape here breaks
  the client silently — say so in the PR description.
