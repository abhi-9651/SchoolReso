# SchoolReso: Progress (What is done)

Mark an item done only after you have tested it.

**Current day:** 2
**Next task:** Explain hashing in your own words, then plan Day 2 (Login API and role check)

## Status

- [x] Day 1: Setup, User model, admin
- [ ] Day 2: Login API and roles
- [ ] Day 3: Login screen and teachers
- [ ] Day 4: Item API
- [ ] Day 5: Item screens
- [ ] Day 6: Issue API
- [ ] Day 7: Return API
- [ ] Day 8: Issue and return screens
- [ ] Day 9: Damage API
- [ ] Day 10: Damage screens
- [ ] Day 11: AI reads sentence
- [ ] Day 12: AI fills form
- [ ] Day 13: Testing
- [ ] Day 14: Deploy and README

## Day 1 checklist
- [x] Health check shows database connected
- [x] User model created
- [x] Admin created with a hashed password
- [ ] I can explain hashing in my own words

## Daily log (copy this block for each day)

### Day __ (date: ______)
- **Built:**
- **Files changed:**
- **What I understood:**
- **Errors and how I fixed them:**
- **Doubts:**
- **Revise tomorrow:**

### Day 1 (date: 2026-12-30)
- **Built:** Fixed `.env` path loading for ES Modules, created the `User` Mongoose model, and added the idempotent `npm run seed:admin` script with `bcrypt` password hashing.
- **Files changed:** `server/config/loadEnv.js`, `server/server.js`, `server/models/User.js`, `server/scripts/seedAdmin.js`, `server/package.json`, `server/package-lock.json`, `server/.env.example`, `docs/PROGRESS.md`
- **What I understood:** *(fill in after explaining hashing in your own words)*
- **Errors and how I fixed them:**
  - `GET /api/health` returned `database: "not_configured"` when started from outside `server/` because `dotenv/config` looks in `process.cwd()`. Fixed by loading `server/.env` relative to `server/config/loadEnv.js` via `import.meta.url`.
  - `schoolreso` did not appear in MongoDB Compass until the first document was inserted, because MongoDB creates databases lazily.
- **Doubts:**
- **Revise tomorrow:** Hashing with `bcrypt`, Mongoose schema vs model, unique indexes (`code=11000`), idempotent scripts.
