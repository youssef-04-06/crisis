import React, { useEffect, useState } from "react";
import { BedDouble, ClipboardList, Clock3, Handshake, House, X } from "lucide-react";
import api from "../api.js";
import BeaconIndicator from "../components/BeaconIndicator.jsx";
import AdminSidebar from "../components/AdminSidebar.jsx";

export default function AdminDashboard() {
  const [tab, setTab] = useState("shelters");
  const [shelters, setShelters] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [registrationDraftStatus, setRegistrationDraftStatus] = useState({});
  const [notifyingRegistrationId, setNotifyingRegistrationId] = useState("");
  const [registrationActionError, setRegistrationActionError] = useState("");
  const [volunteers, setVolunteers] = useState([]);
  const [volunteerDraftStatus, setVolunteerDraftStatus] = useState({});
  const [notifyingVolunteerId, setNotifyingVolunteerId] = useState("");
  const [volunteerActionError, setVolunteerActionError] = useState("");
  const [needFilter, setNeedFilter] = useState("all");
  const [newShelter, setNewShelter] = useState({
    name: "", location: "", capacity: "", occupied: "", contact: "", services: "",
  });

  function loadShelters() {
    api.get("/shelters").then((res) => setShelters(res.data));
  }
  function loadRegistrations() {
    api.get("/registrations").then((res) => {
      setRegistrations(res.data);
      setRegistrationDraftStatus((prev) => {
        const next = { ...prev };
        for (const registration of res.data) {
          next[registration.id] = next[registration.id] || registration.status;
        }
        return next;
      });
    });
  }
  function loadVolunteers() {
    api.get("/volunteers").then((res) => {
      setVolunteers(res.data);
      setVolunteerDraftStatus((prev) => {
        const next = { ...prev };
        for (const volunteer of res.data) {
          next[volunteer.id] = next[volunteer.id] || volunteer.status;
        }
        return next;
      });
    });
  }

  useEffect(() => {
    loadShelters();
    loadRegistrations();
    loadVolunteers();
  }, []);

  async function updateOccupancy(shelter, delta) {
    const occupied = Math.max(0, Math.min(shelter.capacity, shelter.occupied + delta));
    await api.put(`/shelters/${shelter.id}`, { occupied });
    loadShelters();
  }

  async function addShelter(e) {
    e.preventDefault();
    await api.post("/shelters", {
      ...newShelter,
      capacity: Number(newShelter.capacity),
      occupied: Number(newShelter.occupied) || 0,
      services: newShelter.services.split(",").map((s) => s.trim()).filter(Boolean),
    });
    setNewShelter({ name: "", location: "", capacity: "", occupied: "", contact: "", services: "" });
    loadShelters();
  }

  async function removeShelter(id) {
    if (!confirm("Remove this shelter?")) return;
    await api.delete(`/shelters/${id}`);
    loadShelters();
  }

  async function setStatus(reg, status) {
    await api.put(`/registrations/${reg.id}`, { status });
    loadRegistrations();
  }

  function updateRegistrationDraft(id, status) {
    setRegistrationDraftStatus((prev) => ({ ...prev, [id]: status }));
  }

  async function notifyRegistration(registration) {
    const status = registrationDraftStatus[registration.id] || registration.status;
    setRegistrationActionError("");
    setNotifyingRegistrationId(registration.id);

    try {
      await setStatus(registration, status);
      const res = await api.post(`/registrations/${registration.id}/notify-assignment`, {
        status,
        adminPhone: "+96181754630",
      });

      if (res.data?.whatsappUrl) {
        window.open(res.data.whatsappUrl, "_blank", "noopener,noreferrer");
      }
    } catch {
      setRegistrationActionError("Could not update and notify this registration right now. Please try again.");
    } finally {
      setNotifyingRegistrationId("");
    }
  }

  async function setVolunteerStatus(volunteer, status) {
    await api.put(`/volunteers/${volunteer.id}`, { status });
    loadVolunteers();
  }

  function updateVolunteerDraft(id, status) {
    setVolunteerDraftStatus((prev) => ({ ...prev, [id]: status }));
  }

  async function notifyVolunteer(volunteer) {
    const status = volunteerDraftStatus[volunteer.id] || volunteer.status;
    setVolunteerActionError("");
    setNotifyingVolunteerId(volunteer.id);

    try {
      await setVolunteerStatus(volunteer, status);
      const res = await api.post(`/volunteers/${volunteer.id}/notify-assignment`, {
        status,
        adminPhone: "+96181754630",
      });

      if (res.data?.whatsappUrl) {
        window.open(res.data.whatsappUrl, "_blank", "noopener,noreferrer");
      }
    } catch {
      setVolunteerActionError("Could not update and notify this volunteer right now. Please try again.");
    } finally {
      setNotifyingVolunteerId("");
    }
  }

  const filteredRegistrations = registrations.filter(
    (r) => needFilter === "all" || r.needs.includes(needFilter)
  );

  return (
    <div className="admin-layout admin-dashboard">
      <AdminSidebar
        tab={tab}
        setTab={setTab}
        counts={{ shelters: shelters.length, registrations: registrations.length, volunteers: volunteers.length }}
      />

      <main className="admin-main admin-dashboard__main">
        <div className="page__header admin-page__header">
          <div className="admin-page__header-text">
            <h1>
              {tab === "shelters" && "Shelters"}
              {tab === "registrations" && "Registrations"}
              {tab === "volunteers" && "Volunteers"}
            </h1>
            <p>
              {tab === "shelters"
                ? "Manage shelter capacity and add new locations."
                : tab === "registrations"
                  ? "Review incoming requests and update their status."
                  : "Review volunteer signups and update assignment status."}
            </p>
          </div>
        </div>

        {tab === "shelters" && (
          <>
            <div className="row g-4 mt-1">
              {shelters.map((shelter) => (
                <div className="col-md-6 col-lg-4" key={shelter.id}>
                  <div className="glass-card shelter-card h-100">
                    <div className="d-flex justify-content-between align-items-start">
                      <h3 className="shelter-card__name">{shelter.name}</h3>
                      <button className="icon-btn" title="Remove shelter" onClick={() => removeShelter(shelter.id)}>
                        <X size={14} strokeWidth={2.4} />
                      </button>
                    </div>
                    <p className="shelter-card__location">{shelter.location}</p>
                    <BeaconIndicator occupied={shelter.occupied} capacity={shelter.capacity} />
                    <div className="d-flex align-items-center gap-2 mt-3">
                      <button className="btn-beacon-outline btn-sm" onClick={() => updateOccupancy(shelter, -1)}>−1</button>
                      <span className="shelter-card__capacity">{shelter.occupied} / {shelter.capacity}</span>
                      <button className="btn-beacon-outline btn-sm" onClick={() => updateOccupancy(shelter, 1)}>+1</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-card form-glass mt-4">
              <h4 className="mb-3">Add a new shelter</h4>
              <form onSubmit={addShelter}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <input className="form-control-glass" placeholder="Shelter name" required
                      value={newShelter.name} onChange={(e) => setNewShelter({ ...newShelter, name: e.target.value })} />
                  </div>
                  <div className="col-md-6">
                    <input className="form-control-glass" placeholder="Location" required
                      value={newShelter.location} onChange={(e) => setNewShelter({ ...newShelter, location: e.target.value })} />
                  </div>
                  <div className="col-md-3">
                    <input type="number" className="form-control-glass" placeholder="Capacity" required
                      value={newShelter.capacity} onChange={(e) => setNewShelter({ ...newShelter, capacity: e.target.value })} />
                  </div>
                  <div className="col-md-3">
                    <input type="number" className="form-control-glass" placeholder="Currently occupied"
                      value={newShelter.occupied} onChange={(e) => setNewShelter({ ...newShelter, occupied: e.target.value })} />
                  </div>
                  <div className="col-md-3">
                    <input className="form-control-glass" placeholder="Contact number"
                      value={newShelter.contact} onChange={(e) => setNewShelter({ ...newShelter, contact: e.target.value })} />
                  </div>
                  <div className="col-md-3">
                    <input className="form-control-glass" placeholder="Services (comma separated)"
                      value={newShelter.services} onChange={(e) => setNewShelter({ ...newShelter, services: e.target.value })} />
                  </div>
                </div>
                <button className="btn-beacon mt-3" type="submit">Add shelter</button>
              </form>
            </div>
          </>
        )}

        {tab === "registrations" && (
          <>
            {registrationActionError && (
              <div className="alert-glass alert-glass--danger mb-3">{registrationActionError}</div>
            )}
            <div className="filter-row">
              {["all", "Food", "Water", "Medical", "Clothing", "Shelter", "Other"].map((n) => (
                <button key={n} className={`chip-filter ${needFilter === n ? "chip-filter--active" : ""}`} onClick={() => setNeedFilter(n)}>
                  {n === "all" ? "All needs" : n}
                </button>
              ))}
            </div>

            <div className="glass-card mt-3 p-0 overflow-hidden">
              <table className="table-glass">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Family</th>
                    <th>Phone</th>
                    <th>Location</th>
                    <th>Needs</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRegistrations.map((r) => (
                    <tr key={r.id}>
                      <td>{r.fullName}</td>
                      <td>{r.familySize}</td>
                      <td>{r.phone}</td>
                      <td>{r.currentLocation}</td>
                      <td>
                        {r.needs.map((n) => <span className="service-chip service-chip--sm" key={n}>{n}</span>)}
                      </td>
                      <td>
                        <span className={`status-pill status-pill--${r.status}`}>{r.status}</span>
                      </td>
                      <td>
                        <div className="volunteer-admin__actions">
                          <select
                            className="form-control-glass form-control-glass--sm"
                            value={registrationDraftStatus[r.id] || r.status}
                            onChange={(e) => updateRegistrationDraft(r.id, e.target.value)}
                          >
                            <option value="pending">Pending</option>
                            <option value="assigned">Assigned</option>
                            <option value="housed">Housed</option>
                          </select>
                          <button
                            type="button"
                            className="btn btn-beacon volunteer-admin__notify-btn"
                            disabled={notifyingRegistrationId === r.id || (registrationDraftStatus[r.id] || r.status) !== "assigned"}
                            onClick={() => notifyRegistration(r)}
                          >
                            {notifyingRegistrationId === r.id ? "Sending..." : "Assign & Notify"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredRegistrations.length === 0 && (
                    <tr><td colSpan="7" className="text-muted-glass text-center py-4">No registrations yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {tab === "volunteers" && (
          <>
            {volunteerActionError && (
              <div className="alert-glass alert-glass--danger mb-3">{volunteerActionError}</div>
            )}
            <div className="glass-card mt-3 p-0 overflow-hidden">
              <table className="table-glass">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Contact</th>
                    <th>City</th>
                    <th>Skills</th>
                    <th>Availability</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {volunteers.map((v) => (
                    <tr key={v.id}>
                      <td>{v.fullName}</td>
                      <td>
                        <div>{v.email}</div>
                        <div className="text-muted-glass">{v.phone}</div>
                      </td>
                      <td>{v.city || "--"}</td>
                      <td className="volunteer-skills-cell">
                        {Array.isArray(v.skills) && v.skills.length > 0
                          ? v.skills.map((skill) => <span className="volunteer-skill-chip" key={skill}>{skill}</span>)
                          : <span className="text-muted-glass">No skills selected</span>}
                      </td>
                      <td>{v.availability || "--"}</td>
                      <td>
                        <span className={`status-pill status-pill--${v.status}`}>{v.status}</span>
                      </td>
                      <td>
                        <div className="volunteer-admin__actions">
                          <select
                            className="form-control-glass form-control-glass--sm"
                            value={volunteerDraftStatus[v.id] || v.status}
                            onChange={(e) => updateVolunteerDraft(v.id, e.target.value)}
                          >
                            <option value="pending">Pending</option>
                            <option value="assigned">Assigned</option>
                            <option value="housed">Housed</option>
                          </select>
                          <button
                            type="button"
                            className="btn btn-beacon volunteer-admin__notify-btn"
                            disabled={notifyingVolunteerId === v.id}
                            onClick={() => notifyVolunteer(v)}
                          >
                            {notifyingVolunteerId === v.id ? "Sending..." : "Update & Notify"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {volunteers.length === 0 && (
                    <tr><td colSpan="7" className="text-muted-glass text-center py-4">No volunteer submissions yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        <footer className="admin-footer">
          <div className="admin-footer__top">
            <div className="admin-footer__brand">
              <span className="beacon-nav__badge">B</span>
              <div>
                <div className="admin-footer__brand-name">Haven</div>
                <div className="admin-footer__brand-tag">Staff Dashboard</div>
              </div>
            </div>
            <div className="admin-footer__status">
              <span className="admin-footer__status-dot" />
              Live data
            </div>
          </div>

          <div className="admin-footer__widgets">
            <div className="admin-widget">
              <span className="admin-widget__icon"><House size={16} strokeWidth={2.2} /></span>
              <div>
                <div className="admin-widget__value">{shelters.length}</div>
                <div className="admin-widget__label">Shelters</div>
              </div>
            </div>

            <div className="admin-widget">
              <span className="admin-widget__icon"><BedDouble size={16} strokeWidth={2.2} /></span>
              <div>
                <div className="admin-widget__value">
                  {shelters.reduce((sum, s) => sum + Math.max(s.capacity - s.occupied, 0), 0)}
                </div>
                <div className="admin-widget__label">Open beds</div>
              </div>
            </div>

            <div className="admin-widget">
              <span className="admin-widget__icon"><ClipboardList size={16} strokeWidth={2.2} /></span>
              <div>
                <div className="admin-widget__value">{registrations.length}</div>
                <div className="admin-widget__label">Registrations</div>
              </div>
            </div>

            <div className="admin-widget">
              <span className="admin-widget__icon"><Handshake size={16} strokeWidth={2.2} /></span>
              <div>
                <div className="admin-widget__value">{volunteers.length}</div>
                <div className="admin-widget__label">Volunteers</div>
              </div>
            </div>

            <div className="admin-widget">
              <span className="admin-widget__icon"><Clock3 size={16} strokeWidth={2.2} /></span>
              <div>
                <div className="admin-widget__value">
                  {registrations.filter((r) => r.status === "pending").length}
                </div>
                <div className="admin-widget__label">Pending review</div>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}