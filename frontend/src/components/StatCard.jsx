export default function StatCard({ title, value, icon: Icon, color, sub }) {
  return (
    <div style={{
      background: "#13151f", border: "1px solid #1e2235",
      borderRadius: 12, padding: "20px 24px", flex: 1, minWidth: 160
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <p style={{ color: "#64748b", fontSize: 13, marginBottom: 8 }}>{title}</p>
          <p style={{ fontSize: 28, fontWeight: 700, color: "#fff" }}>{value}</p>
          {sub && <p style={{ color: "#64748b", fontSize: 12, marginTop: 4 }}>{sub}</p>}
        </div>
        <div style={{
          background: color + "22", borderRadius: 10,
          padding: 10, display: "flex"
        }}>
          <Icon size={22} color={color} />
        </div>
      </div>
    </div>
  );
}