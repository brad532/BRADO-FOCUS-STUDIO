# Architecture

## Control plane
Next.js App Router + TypeScript on Vercel. Supabase Auth and PostgreSQL hold user, workspace, destination metadata, broadcasts, subscriptions and usage. API routes authenticate every request, enforce workspace membership and plan entitlements, and enqueue work rather than running media processes.

## Media plane
A managed ingest/transcode/playback service receives browser or OBS input. Persistent container workers consume queue jobs and fan out to destination RTMP(S) endpoints. Workers report per-destination health, bitrate, retries and errors. Do not run FFmpeg or long-lived stream processes in Vercel functions.

## Browser studio
WebRTC capture for camera/microphone and screen sharing, with a WHIP-compatible ingest path where supported. OBS connects through a dedicated RTMPS ingest endpoint and per-broadcast stream key.

## Data flow
1. User creates a broadcast and selects authorized destinations.
2. API checks identity, workspace role, plan limits and destination eligibility.
3. Media provider provisions an ingest input; secret references are stored in a vault.
4. Worker starts one output per destination and reports health.
5. Stop/retry actions are queued; recording metadata and usage are persisted.

## Deployment boundaries
Vercel: web/control plane. Supabase: auth/database. Persistent compute: media relay workers. Redis/queue: orchestration. Secret manager/KMS: OAuth refresh tokens and stream keys.
