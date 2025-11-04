import React from "react";

export default function Header({ route, setRoute, user }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <div className="brand">
            <div className="logo">FA</div>
            Farmer Hub
          </div>

          <nav className="nav-tabs" aria-label="Main navigation">
            <button className={route==="dashboard" ? "active" : ""} onClick={()=>setRoute("dashboard")}>Community Blog</button>
            <button className={route==="chat" ? "active" : ""} onClick={()=>setRoute("chat")}>AI Assistant</button>
            <button className={route==="market" ? "active" : ""} onClick={()=>setRoute("market")}>Market Prices</button>
            <button className={route==="blog" ? "active" : ""} onClick={()=>setRoute("schemes")}>Schemes</button>
          </nav>
        </div>

        <div className="right-meta">
          <div style={{background:"#fff3cd",padding:"8px 10px",borderRadius:10}}>🌤 27°C Mumbai</div>
          {user ? (
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <div style={{background:"#ecfdf3",color:"var(--brand)",padding:"8px 10px",borderRadius:10,fontWeight:700}}>{user.name?.[0]||"U"}</div>
              <div style={{textAlign:"right"}}>
                <div style={{fontWeight:600}}>{user.name}</div>
                <div className="small">+91 9xxxxxxxx</div>
              </div>
            </div>
          ) : (
            <button className="btn-primary" onClick={()=>setRoute("login")}>Login</button>
          )}
        </div>
      </div>
    </header>
  );
}
