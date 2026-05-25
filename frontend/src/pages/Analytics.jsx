import { useEffect, useState } from "react";
import { getStats } from "../api";
import Sidebar from "../components/Sidebar";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const COLORS = ["#6366f1", "#34d399", "#f59e0b", "#ef4444", "#60a5fa"];
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export default function Analytics() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getStats().then(r => setStats(r.data)).catch(() => {});
  }, []);

  const pieData = stats
    ? [
        { name: "New", value: stats.newLeads },
        { name: "Contacted", value: stats.contacted },
        { name: "Converted", value: stats.converted },
        { name: "Lost", value: stats.lost },
      ].filter(d => d.value > 0)
    : [];

  const barData = (stats?.monthly || []).map(m => ({
    name: MONTHS[m._id.month - 1],
    leads: m.count,
  }));

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <main style={{ flex: 1, padding: "32px 36px" }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 32 }}>Analytics</h1>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <div style={{ background: "#13151f", border: "1px solid #1e2235", borderRadius: 16, padding: 24 }}>
            <h3 style={{ marginBottom: 20, fontSize: 15, fontWeight: 700 }}>Leads by Status</h3>
            <PieChart width={300} height={250}>
              <Pie data={pieData} cx={140} cy={110} outerRadius={90} dataKey="value" label>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </div>
          <div style={{ background: "#13151f", border: "1px solid #1e2235", borderRadius: 16, padding: 24 }}>
            <h3 style={{ marginBottom: 20, fontSize: 15, fontWeight: 700 }}>Monthly Leads</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData}>
                <XAxis dataKey="name" stroke="#475569" tick={{ fill: "#64748b", fontSize: 12 }} />
                <YAxis stroke="#475569" tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip contentStyle={{ background: "#1a1d2e", border: "none", borderRadius: 8 }} />
                <Bar dataKey="leads" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  );
}