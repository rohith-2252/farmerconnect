// App.jsx
import React, { useState } from "react";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import Chatbot from "./components/Chatbot";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Market from "./components/Market";
import Schemes from "./components/Schemes";

export default function App() {
  const [route, setRoute] = useState("login"); // start from login
  const [user, setUser] = useState(null);

  return (
    <div className="app-root">
      {user && <Header route={route} setRoute={setRoute} user={user} />}
      <main className="container">
        {!user && route === "login" && (
          <Login onLogin={(u) => { setUser(u); setRoute("dashboard"); }} goToSignup={() => setRoute("signup")} />
        )}
        {!user && route === "signup" && (
          <Signup onSignup={(u) => { setUser(u); setRoute("dashboard"); }}onLogin={()=>setRoute("login")} />
        )}
        {user && route === "dashboard" && <Dashboard user={user} />}
        {user && route === "chat" && <Chatbot user={user} />}
        {user && route === "market" && <Market />}
        {user && route === "schemes" && <Schemes />}
      </main>
    </div>
  );
}
