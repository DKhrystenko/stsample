# LO5: Reviews and automated testing

## 5.1 Code review

I reviewed the endpoint code against a simple checklist: input validation,
authorisation, error handling, data exposure, secrets and dependencies.

Issues found:
- The 7 defects listed in LO3 (privilege escalation, password hash exposure,
  wrong user returned, unhashed password on update, missing 404s).
- `/login` error branch uses `err`, which is undefined (should be `error`).
- `GET /user/:userID` is defined twice.
- The API secret is committed in `.env`.
- Dependencies use `"latest"`, so new versions can change behaviour (a newer
  `dotenv` started printing extra log messages).
- npm scripts only worked on Linux/Mac; I fixed this for Windows.
- The original `.gitlab-ci.yml` has `allow_failure: true` on the test stage,
  so the pipeline could never fail.

## 5.2 CI pipeline

The university GitLab has no runners available (screenshot 10a), and the original pipeline
needed a privileged self-hosted Docker runner. So I mirrored the repo to GitHub and
built a pipeline with GitHub Actions (`.github/workflows/ci.yml`): Linux runner,
Node 22, MongoDB 6 service, install dependencies, write config, start the API, run tests.

## 5.3 Automated testing

The full Jest suite (48 tests) runs automatically on every push. The known defects are
marked `it.failing`, so they are tracked without making the pipeline red.

## 5.4 Pipeline works as expected

The pipeline runs green in about 37 seconds with 48/48 tests passing (screenshots 10, 10b),
on Linux, while I developed on Windows. If a test breaks, or one of the known
defects gets fixed, `it.failing` makes the pipeline fail, which is the same failing run
shown locally in screenshot 06.