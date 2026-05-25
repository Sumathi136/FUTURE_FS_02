import { useState } from "react";
import { X, Send } from "lucide-react";
import { updateLead, addNote } from "../api";
import toast from "react-hot-toast";

const inputStyle = {
  background: "#0f1117", border: "1px solid #1e2235",
  borderRadius: 8, padding: "8px 12px", color: "#fff",
  fontSize: 13, outline: "none", width: "100%", boxSizing: "border-box"
};

export default function LeadPanel({ lead, onClose, onUpdate }) {
  const [status, setStatus] = useState(lead.status);
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState(lead.notes || []);

  const saveStatus = async () => {
    try {
      const res = await updateLead(lead._id, { status });
      onUpdate(res.data);
      toast.success("Status updated");
    } catch { toast.error("Failed to update"); }
  };

  const submitNote = async () => {
    if (!note.trim()) return;
    try {
      const res = await addNote(lead._id, note);
      setNotes(res.data.notes);
      setNote("");
      toast.success("Note added");
    } catch { toast.error("Failed to add note"); }
  };

  return (
    <div style={{
      position: "fixed", right: 0, top: 0, bottom: 0, width: 400,
      background: "#13151f", borderLeft: "1px solid #1e2235",
      overflowY: "auto", padding: 28, zIndex: 999
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
        <h3 style={{ fontSize: 18, fontWeight: 700 }}>{lead.name}</h3>
        <button onClick={onClose} style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer" }}>
          <X size={20} />
        </button>
      </div>

      <div style={{ marginBottom: 20, fontSize: 14, lineHeight: 2 }}>
        {[
          ["Email", lead.email],
          ["Phone", lead.phone || "-"],
          ["Company", lead.company || "-"],
          ["Source", lead.source],
        ].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "#64748b" }}>{k}</span>
            <span style={{ color: "#cbd5e1" }}>{v}</span>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 20 }}>
        <label style={{ fontSize: 13, color: "#94a3b8", display: "block", marginBottom: 8 }}>Update Status</label>
        <div style={{ display: "flex", gap: 8 }}>
          <select value={status} onChange={e => setStatus(e.target.value)} style={{ ...inputStyle, flex: 1 }}>
            {["new","contacted","converted","lost"].map(s => <option key={s}>{s}</option>)}
          </select>
          <button onClick={saveStatus} style={{
            padding: "8px 14px", background: "#6366f1", border: "none",
            borderRadius: 8, color: "#fff", cursor: "pointer", fontWeight: 600, fontSize: 13
          }}>Save</button>
        </div>
      </div>

      <div>
        <p style={{ fontSize: 13, color: "#94a3b8", marginBottom: 12 }}>Follow-up Notes</p>
        <div style={{ marginBottom: 12, maxHeight: 200, overflowY: "auto" }}>
          {notes.length === 0 && <p style={{ color: "#475569", fontSize: 13 }}>No notes yet.</p>}
          {notes.map((n, i) => (
            <div key={i} style={{
              background: "#0f1117", borderRadius: 8, padding: "10px 14px",
              marginBottom: 8, fontSize: 13
            }}>
              <p style={{ color: "#cbd5e1" }}>{n.text}</p>
              <p style={{ color: "#475569", fontSize: 11, marginTop: 4 }}>
                {new Date(n.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <input
            value={note} onChange={e => setNote(e.target.value)}
            placeholder="Add a note..." style={{ ...inputStyle, flex: 1 }}
            onKeyDown={e => e.key === "Enter" && submitNote()}
          />
          <button onClick={submitNote} style={{
            background: "#6366f1", border: "none", borderRadius: 8,
            padding: "8px 12px", color: "#fff", cursor: "pointer"
          }}><Send size={16} /></button>
        </div>
      </div>
    </div>
  );
}