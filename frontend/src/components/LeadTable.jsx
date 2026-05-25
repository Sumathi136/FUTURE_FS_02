import { Trash2, Eye } from "lucide-react";

const statusColors = {
  new: { bg: "#1e3a5f", color: "#60a5fa" },
  contacted: { bg: "#1e3a2f", color: "#34d399" },
  converted: { bg: "#2d1f5f", color: "#a78bfa" },
  lost: { bg: "#3a1f1f", color: "#f87171" },
};

export default function LeadTable({ leads, onView, onDelete }) {
  if (!leads.length)
    return (
      <div style={{ textAlign: "center", padding: 60, color: "#475569" }}>
        No leads found.
      </div>
    );

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #1e2235" }}>
            {["Name", "Email", "Company", "Source", "Status", "Date", "Actions"].map(h => (
              <th key={h} style={{
                padding: "12px 16px", textAlign: "left",
                color: "#64748b", fontWeight: 600, fontSize: 12,
                textTransform: "uppercase", letterSpacing: "0.05em"
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => {
            const s = statusColors[lead.status] || statusColors.new;
            return (
              <tr key={lead._id} style={{ borderBottom: "1px solid #1a1d2e" }}
                onMouseEnter={e => e.currentTarget.style.background = "#1a1d2e"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <td style={{ padding: "14px 16px", color: "#fff", fontWeight: 500 }}>{lead.name}</td>
                <td style={{ padding: "14px 16px", color: "#94a3b8" }}>{lead.email}</td>
                <td style={{ padding: "14px 16px", color: "#94a3b8" }}>{lead.company || "-"}</td>
                <td style={{ padding: "14px 16px", color: "#94a3b8" }}>{lead.source}</td>
                <td style={{ padding: "14px 16px" }}>
                  <span style={{
                    background: s.bg, color: s.color,
                    padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600
                  }}>{lead.status}</span>
                </td>
                <td style={{ padding: "14px 16px", color: "#64748b", fontSize: 12 }}>
                  {new Date(lead.createdAt).toLocaleDateString()}
                </td>
                <td style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => onView(lead)} style={{
                      background: "#1e2235", border: "none", borderRadius: 6,
                      padding: "6px 10px", color: "#6366f1", cursor: "pointer"
                    }}><Eye size={15} /></button>
                    <button onClick={() => onDelete(lead._id)} style={{
                      background: "#1e2235", border: "none", borderRadius: 6,
                      padding: "6px 10px", color: "#ef4444", cursor: "pointer"
                    }}><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}