import { useState } from "react";
import { X } from "lucide-react";

const inputStyle = {
  width: "100%", background: "#0f1117", border: "1px solid #1e2235",
  borderRadius: 8, padding: "10px 14px", color: "#fff", fontSize: 14,
  outline: "none", boxSizing: "border-box"
};

const labelStyle = { fontSize: 13, color: "#94a3b8", marginBottom: 6, display: "block" };

export default function LeadModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "",
    source: "Website", status: "new"
  });

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000
    }}>
      <div style={{
        background: "#13151f", border: "1px solid #1e2235",
        borderRadius: 16, padding: 32, width: 480, maxWidth: "95vw"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700 }}>Add New Lead</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer" }}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={submit}>
          {[
            { label: "Name *", name: "name", type: "text", required: true },
            { label: "Email *", name: "email", type: "email", required: true },
            { label: "Phone", name: "phone", type: "text" },
            { label: "Company", name: "company", type: "text" },
          ].map(({ label, name, type, required }) => (
            <div key={name} style={{ marginBottom: 16 }}>
              <label style={labelStyle}>{label}</label>
              <input
                name={name} type={type} value={form[name]}
                onChange={handle} required={required} style={inputStyle}
                placeholder={label.replace(" *", "")}
              />
            </div>
          ))}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
            <div>
              <label style={labelStyle}>Source</label>
              <select name="source" value={form.source} onChange={handle} style={inputStyle}>
                {["Website","LinkedIn","Referral","Cold Email","Other"].map(s => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Status</label>
              <select name="status" value={form.status} onChange={handle} style={inputStyle}>
                {["new","contacted","converted","lost"].map(s => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
            <button type="button" onClick={onClose} style={{
              padding: "10px 20px", borderRadius: 8, border: "1px solid #1e2235",
              background: "none", color: "#94a3b8", cursor: "pointer"
            }}>Cancel</button>
            <button type="submit" style={{
              padding: "10px 20px", borderRadius: 8, border: "none",
              background: "#6366f1", color: "#fff", cursor: "pointer", fontWeight: 600
            }}>Save Lead</button>
          </div>
        </form>
      </div>
    </div>
  );
}