import { useEffect, useState } from "react";
import { api } from "../api";

const emptyForm = { name: "", email: "", phone: "" };

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [health, setHealth] = useState(null);

  const loadContacts = async (term = search) => {
    try {
      setError("");
      const data = await api.getContacts(term);
      setContacts(data);
    } catch {
      setError("Could not load contacts. Make sure MySQL and the backend are running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts("");
    api.getHealth().then(setHealth).catch(() => setHealth({ status: "degraded", database: "disconnected" }));
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => loadContacts(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (editingId) {
        await api.updateContact(editingId, form);
      } else {
        await api.createContact(form);
      }
      setForm(emptyForm);
      setEditingId(null);
      await loadContacts(search);
    } catch (err) {
      setError(err.message || "Failed to save contact.");
    }
  };

  const handleEdit = (contact) => {
    setEditingId(contact.id);
    setForm({ name: contact.name, email: contact.email, phone: contact.phone });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this contact?")) return;
    try {
      await api.deleteContact(id);
      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm);
      }
      await loadContacts(search);
    } catch {
      setError("Failed to delete contact.");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  return (
    <>
      <header className="page-header">
        <h2>Contacts</h2>
        <p>Add contacts and search by name, email, or phone. All data is stored in MySQL.</p>
        {health && (
          <div style={{ marginTop: 12 }}>
            <span className="badge">
              <span className="status-dot" />
              API {health.status === "ok" ? "Connected" : "Degraded"} · MySQL{" "}
              {health.database === "connected" ? "Online" : "Offline"}
            </span>
          </div>
        )}
      </header>

      {error && <div className="error-banner">{error}</div>}

      <div className="grid grid-2">
        <section className="card">
          <h3>{editingId ? "Edit Contact" : "Add Contact"}</h3>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
              />
            </label>
            <label>
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
              />
            </label>
            <label>
              Phone
              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                required
              />
            </label>
            <div className="form-actions">
              <button type="submit" className="btn-primary">
                {editingId ? "Update Contact" : "Add Contact"}
              </button>
              {editingId && (
                <button type="button" className="btn-secondary" onClick={handleCancel}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="card">
          <div className="list-header">
            <h3>Contact List ({contacts.length})</h3>
            <input
              type="search"
              className="search-input"
              placeholder="Search name, email, phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {loading ? (
            <div className="loading">Loading contacts…</div>
          ) : contacts.length === 0 ? (
            <p className="empty-state">No contacts found. Add one using the form.</p>
          ) : (
            <div className="contact-list">
              {contacts.map((contact) => (
                <div key={contact.id} className="contact-item">
                  <div>
                    <strong>{contact.name}</strong>
                    <div className="contact-meta">{contact.email}</div>
                    <div className="contact-meta">{contact.phone}</div>
                  </div>
                  <div className="contact-actions">
                    <button type="button" className="btn-secondary" onClick={() => handleEdit(contact)}>
                      Edit
                    </button>
                    <button type="button" className="btn-danger" onClick={() => handleDelete(contact.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
