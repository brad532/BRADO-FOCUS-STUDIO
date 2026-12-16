import Link from "next/link";

export default function Home() {
  return <main className="landing-shell">
    <nav className="landing-nav">
      <Link href="/" className="brand-mark">BRADO <span>STREAMS</span></Link>
      <div className="nav-actions"><Link href="/login" className="nav-link">Sign in</Link><Link href="/signup" className="button-link">Get started</Link></div>
    </nav>
    <section className="hero">
      <p className="eyebrow">POWERED BY BRADO FOCUS STUDIO</p>
      <h1>One stream.<br /><span>Every audience.</span></h1>
      <p className="hero-copy">A creator-first multistreaming platform for artists, churches, businesses and podcasters. Built in Kenya, ready to reach audiences everywhere.</p>
      <div className="hero-actions"><Link href="/signup" className="button-link">Create your free account</Link><Link href="/login" className="text-link">I already have an account →</Link></div>
      <div className="feature-grid">
        {[
          ["01","Browser Live Studio","A simple control room for your broadcasts."],
          ["02","OBS / RTMP Ingest","Connect the tools you already use."],
          ["03","Multi-platform Publishing","Manage destinations from one workspace."],
          ["04","Recordings & Analytics","Keep track of your broadcasts and reach."]
        ].map(([number,title,description])=><article className="feature-card" key={number}><span>{number}</span><h2>{title}</h2><p>{description}</p></article>)}
      </div>
    </section>
    <footer className="landing-footer">BRADO STREAMS · A BRADO FOCUS STUDIO PRODUCT <span>Development preview — live publishing is not enabled yet.</span></footer>
  </main>;
}
