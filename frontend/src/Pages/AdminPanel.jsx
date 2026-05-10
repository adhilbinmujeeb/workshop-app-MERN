import { useEffect, useMemo, useState } from "react";
import {
  createWorkshop,
  deleteWorkshop,
  getAllWorkshops,
  updateWorkshop,
} from "../services/api";

const emptyForm = {
  title: "",
  description: "",
  date: "",
  location: "",
  capacity: "",
  sessionTitle: "",
  speaker: "",
  time: "",
};

const toDateInputValue = (date) => {
  if (!date) return "";
  return new Date(date).toISOString().slice(0, 10);
};

export default function AdminPanel() {
  const [workshops, setWorkshops] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const isEditing = Boolean(editingId);

  const totalRegistrations = useMemo(
    () =>
      workshops.reduce(
        (total, workshop) => total + (workshop.registeredUsers?.length || 0),
        0
      ),
    [workshops]
  );

  const loadWorkshops = async () => {
    setError("");
    try {
      const data = await getAllWorkshops();
      setWorkshops(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWorkshops();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const buildPayload = () => {
    const sessions =
      form.sessionTitle || form.speaker || form.time
        ? [
            {
              title: form.sessionTitle || "Main Session",
              speaker: form.speaker || "Workshop Team",
              time: form.time || "TBA",
            },
          ]
        : [];

    return {
      title: form.title.trim(),
      description: form.description.trim(),
      date: form.date,
      location: form.location.trim(),
      capacity: Number(form.capacity),
      sessions,
    };
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const payload = buildPayload();
      const response = isEditing
        ? await updateWorkshop(editingId, payload)
        : await createWorkshop(payload);

      setMessage(response.message);
      resetForm();
      await loadWorkshops();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (workshop) => {
    const firstSession = workshop.sessions?.[0] || {};

    setEditingId(workshop._id);
    setForm({
      title: workshop.title || "",
      description: workshop.description || "",
      date: toDateInputValue(workshop.date),
      location: workshop.location || "",
      capacity: workshop.capacity || "",
      sessionTitle: firstSession.title || "",
      speaker: firstSession.speaker || "",
      time: firstSession.time || "",
    });
    setMessage("");
    setError("");
  };

  const handleDelete = async (workshop) => {
    const confirmed = window.confirm(`Delete "${workshop.title}"?`);
    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      const response = await deleteWorkshop(workshop._id);
      setMessage(response.message);
      if (editingId === workshop._id) {
        resetForm();
      }
      await loadWorkshops();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex flex-column flex-lg-row justify-content-between gap-3 mb-4">
        <div>
          <h2 className="fw-bold text-success mb-1">Admin Panel</h2>
          <p className="text-white-50 mb-0">
            Manage workshops, capacity, schedule details, and registrations.
          </p>
        </div>

        <div className="d-flex gap-3">
          <div className="admin-stat">
            <span>{workshops.length}</span>
            <small>Workshops</small>
          </div>
          <div className="admin-stat">
            <span>{totalRegistrations}</span>
            <small>Registrations</small>
          </div>
        </div>
      </div>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-4">
        <div className="col-lg-5">
          <form className="admin-panel-card" onSubmit={handleSubmit}>
            <h4 className="mb-3">{isEditing ? "Edit Workshop" : "Create Workshop"}</h4>

            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                className="form-control"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                name="description"
                rows="4"
                value={form.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Date</label>
                <input
                  className="form-control"
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Capacity</label>
                <input
                  className="form-control"
                  type="number"
                  min="1"
                  name="capacity"
                  value={form.capacity}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="mt-3">
              <label className="form-label">Location</label>
              <input
                className="form-control"
                name="location"
                value={form.location}
                onChange={handleChange}
                required
              />
            </div>

            <hr className="border-secondary my-4" />

            <h5 className="mb-3">Primary Session</h5>
            <div className="mb-3">
              <label className="form-label">Session Title</label>
              <input
                className="form-control"
                name="sessionTitle"
                value={form.sessionTitle}
                onChange={handleChange}
              />
            </div>

            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Speaker</label>
                <input
                  className="form-control"
                  name="speaker"
                  value={form.speaker}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Time</label>
                <input
                  className="form-control"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  placeholder="10:00 AM"
                />
              </div>
            </div>

            <div className="d-flex gap-2 mt-4">
              <button className="btn btn-success flex-grow-1" disabled={saving}>
                {saving ? "Saving..." : isEditing ? "Update Workshop" : "Create Workshop"}
              </button>
              {isEditing && (
                <button
                  className="btn btn-outline-light"
                  type="button"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="col-lg-7">
          <div className="admin-panel-card">
            <h4 className="mb-3">Workshop List</h4>

            {loading && <p className="text-white-50">Loading workshops...</p>}

            {!loading && workshops.length === 0 && (
              <p className="text-white-50 mb-0">No workshops available.</p>
            )}

            {!loading && workshops.length > 0 && (
              <div className="table-responsive">
                <table className="table table-dark table-hover align-middle admin-table">
                  <thead>
                    <tr>
                      <th>Workshop</th>
                      <th>Date</th>
                      <th>Seats</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {workshops.map((workshop) => {
                      const registeredCount = workshop.registeredUsers?.length || 0;
                      return (
                        <tr key={workshop._id}>
                          <td>
                            <div className="fw-semibold">{workshop.title}</div>
                            <small className="text-white-50">{workshop.location}</small>
                          </td>
                          <td>{new Date(workshop.date).toLocaleDateString()}</td>
                          <td>
                            {registeredCount}/{workshop.capacity}
                          </td>
                          <td>
                            <div className="d-flex justify-content-end gap-2">
                              <button
                                className="btn btn-sm btn-outline-light"
                                onClick={() => handleEdit(workshop)}
                              >
                                Edit
                              </button>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleDelete(workshop)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
