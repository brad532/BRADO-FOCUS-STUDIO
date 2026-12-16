# Security baseline

- Keep all secrets out of Git; use a managed secret store/KMS.
- Encrypt OAuth refresh tokens and stream keys at rest; never return them after creation.
- Enforce workspace-scoped authorization and server-side plan quotas on every mutation.
- Validate OAuth state, PKCE where supported, webhook signatures and replay windows.
- Prevent SSRF in custom RTMP destinations: block private/link-local/loopback ranges, validate DNS resolution and re-check redirects.
- Rate-limit auth, stream start/stop and destination management.
- Add audit logs, MFA for platform administrators, key rotation, backups and incident alerts.
- Publish privacy, terms, copyright/takedown and acceptable-use policies before launch.
