// Login.jsx
import React, { useState } from "react";

export default function Login({ onLogin, goToSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    if (!email || !password) return alert("Please enter both fields");

    try {
      const res = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Login successful!");
        onLogin(data.user);
      } else {
        alert(data.message || "Login failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  }

  return (
    <div className="login-center">
      <form className="login-card card" onSubmit={handleLogin}>
        <h1>Farmer Hub</h1>
        <p>Welcome back! Please log in.</p>

        <label className="small">Email</label>
        <input
          className="input"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label className="small">Password</label>
        <input
          className="input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="btn-primary"
          style={{ width: "100%", marginTop: 12 }}
          type="submit"
        >
          Login
        </button>

        <p style={{ textAlign: "center", marginTop: 10 }}>
          Don’t have an account?{" "}
          <span
            onClick={goToSignup}
            style={{ color: "blue", cursor: "pointer" }}
          >
            Sign up
          </span>
        </p>
      </form>
    </div>
  );
}
