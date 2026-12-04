# LO1: Requirements and testing strategy

System: STSample, a Node.js/Express REST API with MongoDB, user registration/login
(User/Admin roles, JWT, bcrypt) and order management (Box1/Box2).

## 1.1–1.3 Requirements, levels and test approach

| ID | Requirement | Type | Level | Test approach |
|---|---|---|---|---|
| F1 | Register with valid details: malformed email or missing field give code 400 | Functional | Unit/System | Jest + axios API tests, valid and invalid inputs |
| F2 | Login returns a token: wrong password gives 401 | Functional | Integration | API tests |
| F3 | Users can create/view/update/delete their own orders | Functional | System | API tests of the full flow |
| FUN1 | Admin GET `/user/id` returns that user | Functional | Integration | API test with a known user ID |
| FUN2 | User can log in after changing password | Functional | System | Change password, then log in |
| SEC1 | Registration cannot create an Admin | Security | System | Register with role Admin, check role |
| SEC2 | Password hashes never returned | Security | Integration | Check `/users` responses |
| SEC3 | Users cannot access others' orders (403) | Security | Integration | Call as a different user |
| ROB1-3 | Non-existent `order/user` gives 404 | Robustness | Integration | Request a valid but unknown ID |
| P1 | p95 response < 200 ms at approximately 10 users/s | Measurable | System | Artillery load test |
| C1 | ≥ 85% statement / 80% branch coverage | Measurable | All | c8 coverage |
| QL1 | Code is maintainable and runs on Windows and Linux | Qualitative | System | Code review (LO5), run in CI on Linux |



The requirements cover functional, security, robustness, measurable and qualitative types,
 and they sit at unit, integration and system level. The levels weren't arbitrary: role checks
and 404s only fail once the middleware, endpoint and database are wired together, so they're
integration. P1 and C1 have numeric targets, which is why they can be checked rather than just reviewed.

## 1.4 Appropriateness

API tests fit a REST service because they hit it the way a client does, roles and status codes included.
They found 7 real defects, but they need a live server and database, so I couldn't test database failures
without mocking. The load test was short and ran on my PC. The 200 ms target is my estimate, not something
based on real usage. Coverage told me which code ran. It didn't tell me whether the assertions checked
anything, but the guard did that and it caught a test that could never fail. I didn't test NoSQL injection, token expiry or database outages.