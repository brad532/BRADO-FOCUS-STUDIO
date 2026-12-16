# Deployment notes

- Deploy the Next.js control plane to Vercel.
- Provision Supabase projects separately for development, staging and production.
- Run media relay workers on persistent container compute; never run long-lived FFmpeg jobs in serverless functions.
- Use Redis or a durable queue for stream start/stop/retry orchestration.
- Put OAuth tokens and stream keys in a managed secret store/KMS.
- Configure provider webhooks and verify signatures before updating broadcast state.
- Monitor output health, bitrate, dropped frames, worker CPU/network, queue depth and cost per stream-hour.
- Before launch, load-test concurrency, test recovery and key rotation, complete security review, and verify provider API permissions.

The included MediaMTX compose file is for local development only. Do not expose it directly to the public internet without hardened authentication, TLS and network controls.
