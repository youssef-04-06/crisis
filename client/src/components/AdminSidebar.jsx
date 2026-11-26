import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ClipboardList, ExternalLink, Handshake, House, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

const NAV_ITEMS = [
  { key: "shelters", label: "Shelters", icon: House },
  { key: "registrations", label: "Registrations", icon: ClipboardList },
  { key: "volunteers", label: "Volunteers", icon: Handshake },
];

export default function AdminSidebar({ tab, setTab, counts }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar__brand">
        <span className="admin-sidebar__brand-mark"><ShieldCheck size={20} strokeWidth={2.3} /></span>
        <span className="admin-sidebar__brand-text">
          Haven
          <span className="admin-sidebar__brand-tag">Staff Dashboard</span>
        </span>
      </div>

      <nav className="admin-sidebar__nav">
        {NAV_ITEMS.map((item) => {
          const ItemIcon = item.icon;
          return (
          <button
            key={item.key}
            className={`admin-sidebar__link${tab === item.key ? " admin-sidebar__link--active" : ""}`}
            onClick={() => setTab(item.key)}
          >
            <span className="admin-sidebar__link-icon"><ItemIcon size={16} strokeWidth={2.2} /></span>
            <span>{item.label}</span>
            {typeof counts?.[item.key] === "number" && (
              <span className="admin-sidebar__count">{counts[item.key]}</span>
            )}
          </button>
          );
        })}

        <Link to="/" className="admin-sidebar__link">
          <span className="admin-sidebar__link-icon"><ExternalLink size={16} strokeWidth={2.2} /></span>
          <span>View Haven</span>
        </Link>
      </nav>

      <div className="admin-sidebar__footer">
        <button className="admin-sidebar__logout" onClick={handleLogout}>
          Log out
        </button>
      </div>
    </aside>
  );
}