import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, BarChart2, Settings, LogOut, Zap
} from "lucide-react";

const links = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/leads", icon: Users, label: "Leads" },
  { to: "/analytics", icon: BarChart2, label: "Analytics" },
  { to: "/settings", icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside style={{
      width: "220px", minHeight: "100vh", background: "#13151f",
      borderRight: "1px solid #1e2235", display: "flex",
      flexDirection: "column", padding: "24px 0", flexShrink: 0
    }}>
      <div style={{ padding: "0 20px 32px", display: "flex", alignItems: "center", gap: 10 }}>
        <Zap size={24} color="#6366f1" />
        <span style={{ fontWeight: 700, fontSize: 18, color: "#fff" }}>MiniCRM</span>
      </div>
      <nav style={{ flex: 1 }}>
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end={to === "/"} style={({ isActive }) => ({
            display: "flex", alignItems: "center", gap: 12,
            padding: "12px 20px", color: isActive ? "#6366f1" : "#94a3b8",
            background: isActive ? "#1a1d2e" : "transparent",
            borderLeft: isActive ? "3px solid #6366f1" : "3px solid transparent",
            textDecoration: "none", fontSize: 14, fontWeight: 500,
            transition: "all 0.2s"
          })}>
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
      <button onClick={logout} style={{
        display: "flex", alignItems: "center", gap: 12,
        padding: "12px 20px", background: "none", border: "none",
        color: "#ef4444", cursor: "pointer", fontSize: 14, fontWeight: 500
      }}>
        <LogOut size={18} /> Logout
      </button>
    </aside>
  );
}