import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Wholesalers() {
  const [wholesalers, setWholesalers] = useState([]);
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
    fetchWholesalers();
  }, []);

  const fetchWholesalers = async () => {
    try {
      const res = await API.get("/admin/wholesalers");
      setWholesalers(res.data);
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

  const openEditModal = (wholesaler) => {
    setEditing(wholesaler);
    setFormData(wholesaler);
    setShowModal(true);
  };

  const saveWholesaler = async (e) => {
    e.preventDefault();

    try {
      if (editing) {
        const res = await API.put(`/admin/wholesaler/${editing._id}`, formData);
        setWholesalers(wholesalers.map(w => w._id === editing._id ? res.data : w));
      } else {
        const res = await API.post("/admin/wholesalers", formData);
        setWholesalers([...wholesalers, res.data]);
      }

      setShowModal(false);
    } catch (err) {
      console.error("Save failed", err);
    }
  };

  const deleteWholesaler = async (id) => {
    if (!window.confirm("Delete this wholesaler?")) return;
    await API.delete(`/admin/wholesaler/${id}`);
    setWholesalers(wholesalers.filter(w => w._id !== id));
  };

  if (loading) return <p style={{ padding: 40 }}>Loading wholesalers...</p>;

  return (
    <div style={{ padding: 24 }}>
      <button onClick={() => navigate("/")}>← Back</button>
      <h1>🏭 Wholesalers</h1>

      <button onClick={openAddModal} style={{ marginTop: 12 }}>➕ Add Wholesaler</button>

      {wholesalers.map(w => (
        <div key={w._id} style={{ padding: 12, borderBottom: "1px solid #ddd" }}>
          <b>{w.name}</b> — {w.phone}
          <div style={{ float: "right" }}>
            <button onClick={() => openEditModal(w)}>✏️ Edit</button>
            <button onClick={() => deleteWholesaler(w._id)}>❌ Delete</button>
          </div>
        </div>
      ))}

      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <h2>{editing ? "Edit Wholesaler" : "Add Wholesaler"}</h2>

          <form onSubmit={saveWholesaler}>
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
