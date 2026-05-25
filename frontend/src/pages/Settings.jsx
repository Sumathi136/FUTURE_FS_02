import Sidebar from "../components/Sidebar";

export default function Settings() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <main style={{ flex: 1, padding: "32px 36px" }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 32 }}>Settings</h1>
        <div style={{ background: "#13151f", border: "1px solid #1e2235", borderRadius: 16, padding: 32, maxWidth: 480 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Admin Profile</h3>
          {[["Name", user.name], ["Email", user.email], ["Role", "Admin"]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid #1a1d2e", fontSize: 14 }}>
              <span style={{ color: "#64748b" }}>{k}</span>
              <span style={{ color: "#cbd5e1" }}>{v || "—"}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}