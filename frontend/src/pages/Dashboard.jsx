import { useEffect, useState } from "react";
import { getStats, getLeads } from "../api";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import { Users, UserCheck, PhoneCall, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    getStats().then(r => setStats(r.data)).catch(() => {});
    getLeads().then(r => setRecent(r.data.slice(0, 5))).catch(() => {});
  }, []);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <main style={{ flex: 1, padding: "32px 36px", overflowY: "auto" }}>
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 26, fontWeight: 800 }}>Welcome back, {user.name || "Admin"} 👋</h1>
          <p style={{ color: "#64748b", marginTop: 4 }}>Here's what's happening with your leads today.</p>
        </div>

        <div style={{ display: "flex", gap: 20, marginBottom: 36, flexWrap: "wrap" }}>
          <StatCard title="Total Leads" value={stats?.total ?? "—"} icon={Users} color="#6366f1" />
          <StatCard title="New" value={stats?.newLeads ?? "—"} icon={TrendingUp} color="#60a5fa" />
          <StatCard title="Contacted" value={stats?.contacted ?? "—"} icon={PhoneCall} color="#34d399" />
          <StatCard title="Converted" value={stats?.converted ?? "—"} icon={UserCheck} color="#a78bfa" />
        </div>

        <div style={{ background: "#13151f", border: "1px solid #1e2235", borderRadius: 16, padding: 28 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Recent Leads</h2>
          {recent.map(lead => (
            <div key={lead._id} style={{
              display: "flex", justifyContent: "space-between",
              alignItems: "center", padding: "12px 0",
              borderBottom: "1px solid #1a1d2e"
            }}>
              <div>
                <p style={{ fontWeight: 600 }}>{lead.name}</p>
                <p style={{ color: "#64748b", fontSize: 13 }}>{lead.email}</p>
              </div>
              <span style={{
                background: lead.status === "converted" ? "#2d1f5f" : "#1e2235",
                color: lead.status === "converted" ? "#a78bfa" : "#94a3b8",
                padding: "4px 12px", borderRadius: 20, fontSize: 12
              }}>{lead.status}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}