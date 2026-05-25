import { useEffect, useState } from "react";
import { getLeads, createLead, deleteLead } from "../api";
import Sidebar from "../components/Sidebar";
import LeadTable from "../components/LeadTable";
import LeadModal from "../components/LeadModal";
import LeadPanel from "../components/LeadPanel";
import toast from "react-hot-toast";
import { Plus, Search } from "lucide-react";

export default function Leads() {
  const [leads, setLeads] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const fetch = async () => {
    try {
      const res = await getLeads({ search, status: statusFilter });
      setLeads(res.data);
    } catch { toast.error("Failed to load leads"); }
  };

  useEffect(() => { fetch(); }, [search, statusFilter]);

  const handleSave = async (form) => {
    try {
      await createLead(form);
      toast.success("Lead added!");
      setShowModal(false);
      fetch();
    } catch { toast.error("Failed to create lead"); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this lead?")) return;
    try {
      await deleteLead(id);
      toast.success("Lead deleted");
      fetch();
    } catch { toast.error("Failed to delete"); }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <main style={{ flex: 1, padding: "32px 36px", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800 }}>Leads</h1>
          <button onClick={() => setShowModal(true)} style={{
            display: "flex", alignItems: "center", gap: 8,
            background: "#6366f1", border: "none", borderRadius: 10,
            padding: "10px 20px", color: "#fff", cursor: "pointer", fontWeight: 600
          }}>
            <Plus size={18} /> Add Lead
          </button>
        </div>

        <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
          <div style={{ position: "relative", flex: 1 }}>
            <Search size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#64748b" }} />
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search leads..."
              style={{
                width: "100%", background: "#13151f", border: "1px solid #1e2235",
                borderRadius: 8, padding: "10px 12px 10px 36px", color: "#fff",
                outline: "none", fontSize: 14, boxSizing: "border-box"
              }}
            />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{
            background: "#13151f", border: "1px solid #1e2235", borderRadius: 8,
            padding: "10px 14px", color: "#fff", outline: "none", fontSize: 14
          }}>
            <option value="">All Statuses</option>
            {["new","contacted","converted","lost"].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>

        <div style={{ background: "#13151f", border: "1px solid #1e2235", borderRadius: 16, overflow: "hidden" }}>
          <LeadTable leads={leads} onView={setSelected} onDelete={handleDelete} />
        </div>
      </main>

      {showModal && <LeadModal onClose={() => setShowModal(false)} onSave={handleSave} />}
      {selected && (
        <LeadPanel
          lead={selected}
          onClose={() => setSelected(null)}
          onUpdate={(updated) => {
            setLeads(leads.map(l => l._id === updated._id ? updated : l));
            setSelected(updated);
          }}
        />
      )}
    </div>
  );
}