# Security policy

## Reporting a vulnerability

Please do not open a public issue, pull request or discussion for a vulnerability.

Use GitHub's private reporting instead: open the **Security** tab of this repository and choose **Report a vulnerability**. The report stays visible only to the owner until a fix is deployed.

Say what you found, where (event, endpoint or page), and how to reproduce it. Do not test against rooms of other people, and do not send floods of traffic to the hosted server.

## In scope

- The socket API and the HTTP endpoints of the backend (`backend/`), including the feedback form.
- The game logic and the contract in `shared/`: anything that lets a player act as another, read a room they are not in, or break the state of a room.
- The frontend (`frontend/`): script injection, leaks of room ids or player identifiers, missing protections in the security headers.
- The CI pipeline and the configuration in `.github/`, `render.yaml` and the Dockerfiles.

## Out of scope

- Denial of service by sheer traffic volume against the free hosting plans.
- Findings that need a modified browser or device of the victim.
- Issues in third-party services (GitHub, Render, Vercel) themselves.

Hardening ideas that are not exploitable (a missing header, a pinned version) are welcome as normal public issues.
