# Multistreaming Platform — BRADO FOCUS STUDIO

An independent multistreaming SaaS project being developed under BRADO FOCUS STUDIO. The platform is intended for creators, artists, churches, businesses and podcasters, launching in Kenya before expanding across Africa and globally.

## Project status

This repository begins with the application scaffold and technical foundation. It is not yet a production streaming service: live publishing, OAuth integrations, billing, authentication and the media relay must be implemented and tested before launch.

## Initial stack

- Next.js App Router + TypeScript for the web application
- Supabase Auth and PostgreSQL for identity and application data
- Managed live-video ingest/transcoding/playback
- Dedicated persistent media workers for multi-destination fan-out
- Vercel for the web/control plane (not long-running media workers)
- OBS/external encoder support through secure RTMP(S) ingest

## Planned capabilities

- Browser-based live studio and OBS support
- Multi-platform destinations and custom RTMP
- Broadcast scheduling, recordings and analytics
- Free and paid creator plans
- Workspace roles and a founder/super-admin console
- Kenya-first payments, with M-Pesa evaluated alongside card payments

## Security

Never commit .env files, OAuth secrets, service-role keys, stream keys or production credentials. Use a managed secret store/KMS and server-side authorization. Review .env.example for variable names only.

## Local development

Requires Node.js 20+. Copy .env.example to .env.local, install dependencies with npm install, then run npm run dev. Local media testing uses Docker Compose and MediaMTX; do not expose the development configuration publicly.

## Important integration caveat

YouTube, Twitch, Facebook, Instagram and TikTok have different API scopes, review requirements and account eligibility rules. No platform integration should be advertised as guaranteed until its current approval and test requirements are satisfied.

See docs/ for architecture, integrations, security, deployment and roadmap.
