import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createWorkspace } from "@/app/actions/workspace";

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: workspaces } = await supabase
    .from("workspaces").select("id,name,plan,created_at").order("created_at", { ascending: true });

  const params = await searchParams;
  return (
    <main className="dashboard-shell">
      <header className="dashboard-top">
        <Link href="/" className="brand-mark">BRADO <span>STREAMS</span></Link>
        <form action="/auth/signout" method="post"><button className="button-quiet">Sign out</button></form>
      </header>
      <section className="dashboard-content">
        <p className="eyebrow">CREATOR CONTROL ROOM</p>
        <h1>Your studio starts here.</h1>
        <p className="muted">Signed in as {user.email}. Create a workspace to organise your channels, broadcasts and team.</p>
        <div className="workspace-grid">
          {(workspaces ?? []).map(workspace => (
            <article className="workspace-card" key={workspace.id}>
              <p className="eyebrow">{workspace.plan.toUpperCase()} PLAN</p>
              <h2>{workspace.name}</h2>
              <p className="muted">Workspace created and ready for setup.</p>
              <span className="status-pill">Workspace active</span>
            </article>
          ))}
          <article className="workspace-card create-card">
            <h2>Create a workspace</h2>
            <p className="muted">Use a brand, channel or organisation name.</p>
            <form action={createWorkspace} className="workspace-form">
              <input name="name" required maxLength={80} placeholder="e.g. Brado Focus Studio" aria-label="Workspace name" />
              <button>Create workspace</button>
            </form>
          </article>
        </div>
        {params.error && <p className="form-message">We could not complete that action. Check the workspace name and database setup.</p>}
      </section>
    </main>
  );
}
