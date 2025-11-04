import React, { useState } from "react";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import Chatbot from "./components/Chatbot";
import Login from "./components/Login";
import Market from "./components/Market";
import Schemes from "./components/Schemes";


export default function App(){
  const [route, setRoute] = useState("dashboard"); // 'dashboard' | 'chat' | 'market' | 'login'
  const [user, setUser] = useState(null);

  return (
    <div className="app-root">
      <Header route={route} setRoute={setRoute} user={user} />
      <main className="container">
        {route === "dashboard" && <Dashboard />}
        {route === "chat" && <Chatbot user={user} />}
        {route === "market" && <Market />}
        {route === "login" && <Login onLogin={(u)=>{setUser(u); setRoute('dashboard')}} />}
        {route === "schemes" && <Schemes />}
      </main>
      
    </div>
  );
}

