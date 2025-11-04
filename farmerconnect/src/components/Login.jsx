import React, { useState } from "react";

export default function Login({ onLogin }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [lang, setLang] = useState("English");

  async function submit(e) {
    e.preventDefault();
    if (!name || !phone || !password) return alert("Please fill all fields");

    const userData = { name, phone, password, lang };

    try {
      const res = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Registration Successful!");
        onLogin(data.user);
      } else {
        alert(data.message || "Failed to register");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  }
  async function login() {
      
  }
  return (
    <div className="login-center">
      <form className="login-card card" onSubmit={submit}>
        <h1>Farmer Hub</h1>
        <p>Welcome! Provide your details to continue and get agriculture advice in your language.</p>

        <label className="small">Full name</label>
        <input className="input" value={name} onChange={(e) => setName(e.target.value)} />

        <label className="small">Password</label>
        <input
          className="input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label className="small">Mobile number</label>
        <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} />

        <label className="small">Preferred language</label>
        <select className="select" value={lang} onChange={(e) => setLang(e.target.value)}>
          <option>English</option>
          <option>हिन्दी</option>
          <option>मराठी</option>
          <option>தமிழ்</option>
        </select>

        <button className="btn-primary" style={{ width: "100%", marginTop: 12 }} type="submit">
          Sign Up
        </button>
        <button onSubmit={login} type="submit1" style={{ width: "100%", marginTop: 12 }} className="btn-primary">Login</button>
      </form>
      
    </div>
  );
}
