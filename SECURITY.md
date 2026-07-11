# Security Policy

## Supported Versions
The latest `main` branch is supported.

## Reporting a Vulnerability
Please **do not** open a public issue for security vulnerabilities.
Instead, report them privately to the maintainer via email or GitHub Security
Advisories. You can expect an acknowledgement within a few days.

## Scope & Notes
- This project is a **research and educational demo**, not a medical device.
- The `/predict` endpoint validates content-type and file size, and processes
  images in-memory (nothing is persisted).
- For production deployments, add authentication, rate limiting, and run behind
  HTTPS. Do not expose the API publicly without these.
