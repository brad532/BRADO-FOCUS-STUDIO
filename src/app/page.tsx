export default function Home() {
  return <main style={{minHeight:"100vh",padding:"4rem",fontFamily:"Arial",background:"#080d17",color:"#f4f7fb"}}>
    <p style={{letterSpacing:4,color:"#9aa9c0"}}>BRADO FOCUS STUDIO PRESENTS</p>
    <h1 style={{fontSize:"clamp(2.5rem,7vw,5rem)",maxWidth:850}}>One stream. Every audience.</h1>
    <p style={{color:"#aab7ca",maxWidth:650,lineHeight:1.8}}>A creator-first multistreaming platform for artists, churches, businesses and podcasters. Built in Kenya, designed to scale across Africa and beyond.</p>
    <section style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:16,marginTop:48,maxWidth:950}}>
      {["Browser Live Studio","OBS / RTMP Ingest","Multi-platform Publishing","Recordings & Analytics"].map(x=><div key={x} style={{padding:22,border:"1px solid #26334a",borderRadius:14,background:"#101a2a"}}>{x}</div>)}
    </section>
    <p style={{marginTop:48,color:"#71829c",fontSize:13}}>Development scaffold · Live publishing is not yet enabled.</p>
  </main>;
}
