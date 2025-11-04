// Signup.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup( { onSignup, onLogin}) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [lang, setLang] = useState("English");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!username || !email || !phone || !password)
      return alert("Please fill all fields");

    const userData = { username, email, phone, password, lang };

    try {
      const res = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Registration Successful!");
        onSignup(data.user);
      } else {
        alert(data.message || "Failed to register");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  }

  return (
    <div className="login-center">
      <form className="login-card card" onSubmit={handleSubmit}>
        <h1>Farmer Hub</h1>
        <p>Create your account</p>

        <label className="small">Username</label>
        <input className="input" value={username} onChange={(e) => setUsername(e.target.value)} />

        <label className="small">Email</label>
        <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label className="small">Password</label>
        <input
          className="input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label className="small">Phone Number</label>
        <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} />

        <label className="small">Preferred Language</label>
        <select className="select" value={lang} onChange={(e) => setLang(e.target.value)}>
          <option>English</option>
          <option>हिन्दी</option>
          <option>मराठी</option>
          <option>தமிழ்</option>
        </select>

        <button className="btn-primary" style={{ width: "100%", marginTop: 12 }} type="submit">
          Register
        </button>
                <p style={{ textAlign: "center", marginTop: 10 }}>
          I already have Account?{" "}
          <span
            onClick={onLogin}
            style={{ color: "blue", cursor: "pointer" }}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}
