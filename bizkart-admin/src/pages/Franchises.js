import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Franchises() {
  const [franchises, setFranchises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: ""
  });

  const navigate = useNavigate();

  useEffect(() => {
    fetchFranchises();
  }, []);

  const fetchFranchises = async () => {
    try {
      const res = await API.get("/admin/franchises");
      setFranchises(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const openAddModal = () => {
    setEditing(null);
    setFormData({ name: "", phone: "", address: "" });
    setShowModal(true);
  };

  const openEditModal = (franchise) => {
    setEditing(franchise);
    setFormData(franchise);
    setShowModal(true);
  };

  const saveFranchise = async (e) => {
    e.preventDefault();

    try {
      if (editing) {
        const res = await API.put(`/admin/franchise/${editing._id}`, formData);
        setFranchises(franchises.map(f => f._id === editing._id ? res.data : f));
      } else {
        const res = await API.post("/admin/franchises", formData);
        setFranchises([...franchises, res.data]);
      }

      setShowModal(false);
    } catch (err) {
      console.error("Save failed", err);
    }
  };

  const deleteFranchise = async (id) => {
    if (!window.confirm("Delete this franchise?")) return;
    await API.delete(`/admin/franchise/${id}`);
    setFranchises(franchises.filter(f => f._id !== id));
  };

  if (loading) return <p style={{ padding: 40 }}>Loading franchises...</p>;

  return (
    <div style={{ padding: 24 }}>
      <button onClick={() => navigate("/")}>← Back</button>
      <h1>🏢 Franchises</h1>

      <button onClick={openAddModal} style={{ marginTop: 12 }}>➕ Add Franchise</button>

      {franchises.map(f => (
        <div key={f._id} style={{ padding: 12, borderBottom: "1px solid #ddd" }}>
          <b>{f.name}</b> — {f.phone}
          <div style={{ float: "right" }}>
            <button onClick={() => openEditModal(f)}>✏️ Edit</button>
            <button onClick={() => deleteFranchise(f._id)}>❌ Delete</button>
          </div>
        </div>
      ))}

      {/* MODAL */}
      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <h2>{editing ? "Edit Franchise" : "Add Franchise"}</h2>

          <form onSubmit={saveFranchise}>
            <input
              placeholder="Name"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <input
              placeholder="Phone"
              value={formData.phone}
              onChange={e => setFormData({ ...formData, phone: e.target.value })}
              required
            />
            <input
              placeholder="Address"
              value={formData.address}
              onChange={e => setFormData({ ...formData, address: e.target.value })}
            />

            <div style={{ marginTop: 12 }}>
              <button type="submit">Save</button>
              <button type="button" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

function Modal({ children, onClose }) {
  return (
    <div style={overlay}>
      <div style={modalBox}>
        <button onClick={onClose} style={closeBtn}>✖</button>
        {children}
      </div>
    </div>
  );
}

const overlay = {
  position: "fixed",
  top: 0, left: 0, right: 0, bottom: 0,
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const modalBox = {
  background: "#fff",
  padding: 20,
  borderRadius: 12,
  width: 420
};

const closeBtn = {
  float: "right",
  border: "none",
  background: "none",
  cursor: "pointer"
};
