# LO3: Testing techniques, coverage and results

## 3.1 Range of techniques

- Black-box API tests with Jest + axios, covering positive and negative cases for every endpoint and role.
- Database tests straight on the Mongoose models.
- Tests written from the LO1 requirements to expose defects (`api.defects.test.js`).
- Assertion guard (`jest.setup.js`) that catches tests which can’t fail.
- Load testing with Artillery.
- Statement and branch coverage with c8.
- Running the full suite in CI on Linux (LO5).

## 3.2 Evaluation criteria

- Branch coverage is the main criterion because it is stronger than function coverage.
  `orders.js` had 100% function coverage but only 52% branch coverage.
- Requirements coverage: every LO1 requirement has at least one test.
- Performance: p95 response time and error rate from the load test.

## 3.3 Results

| Run | Result | Screenshot |
|---|---|---|
| Original suite | 42/42 passed | 01 |
| Original coverage | 76.5% statements, 68.8% branches | 02, 03 |
| Assertion guard added | 1 test failed: it could never fail | 04 |
| Weak tests fixed | 1 failed (real bug), 41 passed | 05 |
| Defect tests added | 7 failed | 06 |
| Defects marked `it.failing` | 48/48 passed | 07 |
| Coverage after | 79.0% statements, 73.4% branches | 08 |
| Load test | 290 requests, mean 3.3 ms, p95 13.9 ms, 1 failed | 09 |

Defects found:

| ID | Expected | Actual |
|---|---|---|
| SEC1 | Registering with role Admin gives role User | Admin |
| SEC2 | No password in `/users` | bcrypt hash returned |
| FUN1 | `GET /user/:id` returns that user | returns a different user |
| FUN2 | Login works after a password change | 401 (password saved unhashed) |
| ROB1 | Update a non-existent order gives 404 | 400 |
| ROB2 | Delete a non-existent order gives 404 | 400 |
| ROB3 | Get a non-existent user gives 404 | 200 with another user's data |

Screenshots: `docs/screenshots/`. Full load-test output: `docs/performance-summary.txt`.

## 3.4 Evaluation of the results

Coverage only rose by about 2.5% (76.5% → 79.0%), but defects found went from 0 to 7.
That surprised me more than the coverage number. The original suite already ran most of the code,
it just didn't check the results properly. If I did this again I'd write the assertion guard
before adding any tests. The code still not covered is mostly database error handling, which
I can't reach without fault injection. Performance was well within target (p95 13.9 ms vs 200 ms).

