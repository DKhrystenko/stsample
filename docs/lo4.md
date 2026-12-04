# LO4: Limitations of the testing process

## 4.1 Gaps and omissions

- Database-error paths (`catch` blocks, failed DB connection in `server.js`) are not
  tested. Reaching them needs fault injection (e.g. mocking Mongoose to throw).
- No isolated unit tests: everything runs through a live server and database.
- The load test is short (10 s) and light, on a laptop, with one shared test account.
- Not tested: NoSQL injection, token expiry/tampering, database outage.
- SEC1 can't be fixed without changing the test setup, which relies on the bug to create admins.

## 4.2 Target levels

| Measure | Target | Reason |
|---|---|---|
| Statement coverage | 85% | Most code should be run by tests |
| Branch coverage | 80% | Error paths matter for robustness |
| Requirements with a test | 100% | Every LO1 requirement checked |
| p95 response time | < 200 ms | Feels instant to a user |
| Load-test error rate | < 1% | Service should be reliable under load |

## 4.3 Results compared with targets

| Measure | Target | Achieved | Met? |
|---|---|---|---|
| Statement coverage | 85% | 79.0% | No |
| Branch coverage | 80% | 73.4% | No |
| Requirements with a test | 100% | 100% | Yes |
| p95 response time | < 200 ms | 13.9 ms | Yes |
| Load-test error rate | < 1% | 1% (1/100) | Borderline |

Coverage targets were missed mainly because the database-error code can't be reached by
normal API tests. The single load-test failure was caused by the test script (login ran
before registration), not by the server.

## 4.4 How to reach the targets

- Add fault injection so the `catch` blocks actually run.
- Add mutation testing (Stryker) to check whether the assertions actually catch changed behaviour.
- Run longer load tests with ramp-up, stress and soak phases.
- Fix the load-test script so each user registers before logging in.