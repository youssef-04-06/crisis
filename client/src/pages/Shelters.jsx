import React, { useEffect, useState } from "react";
import { BedDouble, Building2, Check, Filter, RadioTower } from "lucide-react";
import api from "../api.js";
import ShelterCard from "../components/ShelterCard.jsx";
import fallbackShelters from "../data/fallbackShelters.js";

export default function Shelters() {
  const [shelters, setShelters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    api
      .get("/shelters")
      .then((res) => {
        if (Array.isArray(res.data)) setShelters(res.data);
        else throw new Error("Shelter API returned an invalid response.");
      })
      .catch(() => {
        setShelters(fallbackShelters);
        setError("Showing the latest saved shelter information.");
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = shelters.filter((s) => {
    if (filter === "all") return true;
    const ratio = s.occupied / s.capacity;
    if (filter === "open") return ratio < 0.85;
    if (filter === "full") return ratio >= 1;
    return true;
  });

  const totalShelters = shelters.length;
  const openShelters = shelters.filter((s) => s.occupied / s.capacity < 0.85).length;
  const availableBeds = shelters.reduce((sum, s) => sum + Math.max(s.capacity - s.occupied, 0), 0);

  return (
    <div className="container page shelters-page">
      <div className="page__header shelters-page__header">
        <div className="eyebrow shelters-page__eyebrow"><RadioTower size={14} strokeWidth={2.2} /> Live shelter network</div>
        <h1 className="shelters-page__title">Shelters <span>near you.</span></h1>
        <p className="text-muted-glass">
          Updated in real time by shelter staff. Tap a shelter to see services and contact details.
        </p>
        <div className="page__hero-panel">
          <div className="status-card status-card--accent">
            <span><Building2 size={15} strokeWidth={2.2} /> Total shelters</span>
            <strong>{totalShelters || "--"}</strong>
          </div>
          <div className="status-card">
            <span><Check size={15} strokeWidth={2.2} /> Open shelters</span>
            <strong>{openShelters || "--"}</strong>
          </div>
          <div className="status-card">
            <span><BedDouble size={15} strokeWidth={2.2} /> Available beds</span>
            <strong>{availableBeds || "--"}</strong>
          </div>
        </div>
        <div className="hero__notes">
          <span>Live availability updates from shelter teams</span>
          <span>Filter by room space, capacity, and access needs</span>
          <span>See emergency intake hours and contact details</span>
        </div>
      </div>

      <div className="filter-row shelters-page__filters">
        <span className="shelters-page__filter-label"><Filter size={15} strokeWidth={2.2} /> View availability</span>
        {[
          { key: "all", label: "All shelters" },
          { key: "open", label: "Has room" },
          { key: "full", label: "Full" },
        ].map((f) => (
          <button
            key={f.key}
            className={`chip-filter ${filter === f.key ? "chip-filter--active" : ""}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading && <p className="text-muted-glass">Loading shelters…</p>}
      {error && <div className="alert-glass alert-glass--danger">{error}</div>}

      <div className="row g-4 mt-1">
        {filtered.map((shelter) => (
          <div className="col-md-6 col-lg-4" key={shelter.id}>
            <ShelterCard shelter={shelter} />
          </div>
        ))}
        {!loading && filtered.length === 0 && (
          <p className="text-muted-glass">No shelters match this filter right now.</p>
        )}
      </div>
    </div>
  );
}
