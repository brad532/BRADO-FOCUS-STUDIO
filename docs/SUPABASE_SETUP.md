# Supabase setup for BRADO STREAMS

## 1. Apply the database schema

1. Open your Supabase project.
2. Open **SQL Editor** and create a new query.
3. Copy the complete contents of `supabase/schema.sql` from this repository.
4. Run the query and confirm it completes without errors.

The schema creates user profiles, workspaces, workspace memberships, broadcast-related tables, Row Level Security policies, a signup trigger, and a protected workspace-creation function.

## 2. Configure authentication

In **Authentication → URL Configuration**:
- Set the Site URL to your deployed app URL.
- Add your local development URL (for example, `http://localhost:3000/**`) to Redirect URLs.
- Keep email/password authentication enabled.

Email confirmation can remain enabled. New users may need to confirm their email before their first sign-in.

## 3. Configure application environment variables

Copy `.env.example` to `.env.local` for local development and set:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
```

Add the same two public application variables in your Vercel project's Environment Variables, then redeploy.

The service-role key is not required for this authentication milestone. Never prefix secret keys with `NEXT_PUBLIC_`, commit them to Git, or expose them in browser code.

## 4. Test the milestone

1. Open `/signup` and register with an email and password of at least 8 characters.
2. Confirm the email if confirmation is enabled.
3. Sign in at `/login`.
4. Confirm the protected `/dashboard` page loads.
5. Create a workspace, such as **Brado Focus Studio**.
6. Confirm the workspace appears after the page reloads.

## Current scope

Authentication and workspace onboarding are implemented in the application code. This does not yet enable live video ingest, multistream distribution, OAuth destination connections, billing, or production deployment. Those are later milestones.
