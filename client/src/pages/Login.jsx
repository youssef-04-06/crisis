import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, LockKeyhole, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await login(username, password);
      navigate("/admin");
    } catch {
      setError("Incorrect username or password.");
    }
  }

  return (
    <div className="container page admin-login-page d-flex justify-content-center">
      <div className="glass-card form-glass login-card admin-login-card">
        <div className="admin-login__brand"><span><ShieldCheck size={23} strokeWidth={2.2} /></span><strong>Haven</strong></div>
        <div className="admin-login__eyebrow"><LockKeyhole size={14} strokeWidth={2.2} /> Staff access</div>
        <h1>Welcome back.</h1>
        <p className="text-muted-glass mb-4">Sign in to coordinate shelters, registrations, and volunteers.</p>

        {error && <div className="alert-glass alert-glass--danger mb-3">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label className="form-label-glass">Username</label>
          <input
            className="form-control-glass mb-3"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoFocus
          />
          <label className="form-label-glass">Password</label>
          <input
            type="password"
            className="form-control-glass mb-4"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="btn btn-beacon btn-lg w-100 admin-login__submit" type="submit">
            <span>Enter dashboard</span><ArrowRight size={18} strokeWidth={2.3} />
          </button>
        </form>
        
      </div>
    </div>
  );
}
