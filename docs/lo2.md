# LO2: Test plan and instrumentation

## 2.1 Test plan

I started from the existing state (42 tests passing) and made these changes:

1. Ran the baseline tests and measured coverage (76.5% statements, 68.8% branches).
2. Added a guard (`jest.setup.js`, `expect.hasAssertions()`) so a test fails if it
   makes no assertion. This caught one test that could never fail.
3. Fixed weak tests by rewriting the vacuous admin test, replacing a placeholder
   `expect(true)` test with a real access check and adding missing `await`s in the DB tests.
4. Wrote 6 tests covering SEC1, SEC2, FUN1, FUN2, ROB1 and ROB2 (api.defects.test.js).
   Together with the rewritten admin 404 test, all 7 defect tests failed, showing real bugs,
    so I marked them it.failing as known defects.
5. Measured coverage again, ran Artillery load test and added CI.

Scaffolding: I kept the existing global setup/teardown (creates and deletes test users)
and a small `status()` helper so every test checks the HTTP status code.

## 2.2 Evaluation of the plan

The plan covers every LO1 requirement and tests allowed and forbidden actions
for each role. It also exposed 7 defects. The main weaknesses are shared test
users and the need for a running server and database. Because Jest runs test files in parallel,
one file changing a shared user could affect another file's tests.
There's no fault injection, so database errors aren't tested. The load test also has an ordering
problem: a login can run before its user is registered, which caused 1 failed request.


## 2.3 Instrumentation

- c8 measures statement/branch coverage of the running server.
- A shutdown hook in `server.js` (type `q`) lets c8 save coverage data. Ctrl+C
  on Windows killed the server first and gave 0% coverage.
- The `hasAssertions` guard instruments the tests themselves.
- The server's existing `console.log` error messages show why a request failed.
- Artillery reports response times per endpoint.

## 2.4 Evaluation of the instrumentation

Coverage and the assertion guard both worked and gave useful evidence.
But the log messages have no timestamps or request IDs, so it’s hard to
match an error to a test. Collecting coverage needs the server started and
stopped by hand.

