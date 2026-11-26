import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ClipboardList, Handshake, House, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="navbar navbar-expand-md beacon-nav">
      <div className="container">
        <Link to="/" className="navbar-brand beacon-nav__brand">
          <span className="beacon-nav__brand-mark" aria-hidden="true">
            <ShieldCheck size={20} strokeWidth={2.35} />
          </span>
          <span className="beacon-nav__brand-name">Haven</span>
        </Link>
        <div className="beacon-nav__links">
          <NavLink to="/shelters" className="beacon-nav__link">
            <span className="beacon-nav__link-icon" aria-hidden="true"><House size={15} strokeWidth={2.2} /></span>
            <span className="beacon-nav__link-label">Find shelter</span>
          </NavLink>
          <NavLink to="/register" className="beacon-nav__link">
            <span className="beacon-nav__link-icon" aria-hidden="true"><ClipboardList size={15} strokeWidth={2.2} /></span>
            <span className="beacon-nav__link-label">Register for help</span>
          </NavLink>
          <NavLink to="/volunteer" className="beacon-nav__link">
            <span className="beacon-nav__link-icon" aria-hidden="true"><Handshake size={15} strokeWidth={2.2} /></span>
            <span className="beacon-nav__link-label">Volunteer</span>
          </NavLink>
          {user ? (
            <>
              <NavLink to="/admin" className="beacon-nav__link">
                Dashboard
              </NavLink>
              <button className="btn btn-beacon-outline btn-sm ms-2" onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : null}
        </div>
      </div>
    </nav>
  );
}
