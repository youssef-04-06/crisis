import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { BedDouble, CheckCircle2, ClipboardCheck, FileText, MapPin, Phone, UserRound, UsersRound } from "lucide-react";
import api from "../api.js";
import fallbackShelters from "../data/fallbackShelters.js";

const NEED_OPTIONS = ["Food", "Water", "Medical", "Clothing", "Shelter", "Other"];

export default function Register() {
  const [searchParams] = useSearchParams();
  const [shelters, setShelters] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    age: "",
    gender: "",
    familySize: 1,
    phone: "",
    currentLocation: "",
    preferredShelterId: searchParams.get("shelter") || "",
    needs: [],
    notes: "",
  });

  const totalShelters = shelters.length;
  const openShelters = shelters.filter((s) => s.occupied / s.capacity < 0.85).length;
  const availableBeds = shelters.reduce((sum, s) => sum + Math.max(s.capacity - s.occupied, 0), 0);

  useEffect(() => {
    api.get("/shelters")
      .then((res) => setShelters(Array.isArray(res.data) ? res.data : fallbackShelters))
      .catch(() => setShelters(fallbackShelters));
  }, []);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function toggleNeed(need) {
    setForm((f) => ({
      ...f,
      needs: f.needs.includes(need)
        ? f.needs.filter((n) => n !== need)
        : [...f.needs, need],
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!form.fullName || !form.phone || !form.currentLocation) {
      setError("Please fill in your name, phone number, and current location.");
      return;
    }
    try {
      await api.post("/registrations", form);
      setSubmitted(true);
    } catch {
      setError("We couldn't submit your form. Please try again.");
    }
  }

  if (submitted) {
    return (
      <div className="container page register-page">
        <div className="glass-card register-success">
          <span className="register-success__icon"><CheckCircle2 size={28} strokeWidth={2.1} /></span>
          <div className="eyebrow">Request received</div>
          <h2>Your request is on its way.</h2>
          <p className="text-muted-glass">
            An aid worker will review your information and contact you at {form.phone}.
            Keep your phone nearby if possible.
          </p>
          <div className="register-success__status"><span /> Shelter staff have your details</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container page page--compact register-page">
      <div className="page__header page__header--compact register-page__header">
        <div className="eyebrow register-page__eyebrow"><ClipboardCheck size={14} strokeWidth={2.2} /> Request assistance</div>
        <h1 className="register-page__title">Register <span>for help.</span></h1>
        <p className="text-muted-glass">
          Tell us about yourself and what you need. This information goes directly to shelter staff.
        </p>
        <div className="page__hero-panel page__hero-panel--compact">
          <div className="status-card status-card--accent">
            <span><UsersRound size={15} strokeWidth={2.2} /> Total shelters</span>
            <strong>{totalShelters || "--"}</strong>
          </div>
          <div className="status-card">
            <span><CheckCircle2 size={15} strokeWidth={2.2} /> Open shelters</span>
            <strong>{openShelters || "--"}</strong>
          </div>
          <div className="status-card">
            <span><BedDouble size={15} strokeWidth={2.2} /> Available beds</span>
            <strong>{availableBeds || "--"}</strong>
          </div>
        </div>
        <div className="hero__notes">
          <span>Direct intake to shelter staff</span>
          <span>Match your needs with open resources</span>
          <span>Share location and access requirements</span>
        </div>
      </div>

      <form className="glass-card form-glass register-form" onSubmit={handleSubmit}>
        {error && <div className="alert-glass alert-glass--danger mb-3">{error}</div>}

        <div className="register-form__intro">
          <span className="register-form__intro-icon"><FileText size={19} strokeWidth={2.2} /></span>
          <span><strong>Tell us what you need</strong><small>Your information goes directly to shelter staff and stays focused on getting you support.</small></span>
        </div>

        <div className="row g-3">
          <div className="col-12"><div className="register-form__section-label"><UserRound size={15} strokeWidth={2.2} /> About you</div></div>
          <div className="col-md-6">
            <label className="form-label-glass">Full name</label>
            <input
              className="form-control-glass"
              value={form.fullName}
              onChange={(e) => update("fullName", e.target.value)}
              placeholder="Your full name"
            />
          </div>
          <div className="col-md-3">
            <label className="form-label-glass">Age</label>
            <input
              type="number"
              min="0"
              className="form-control-glass"
              value={form.age}
              onChange={(e) => update("age", e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <label className="form-label-glass">Gender</label>
            <select
              className="form-control-glass"
              value={form.gender}
              onChange={(e) => update("gender", e.target.value)}
            >
              <option value="">Prefer not to say</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="col-md-4">
            <label className="form-label-glass">Family size (incl. you)</label>
            <input
              type="number"
              min="1"
              className="form-control-glass"
              value={form.familySize}
              onChange={(e) => update("familySize", e.target.value)}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label-glass">Phone number</label>
            <input
              className="form-control-glass"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="Where can we reach you?"
            />
          </div>
          <div className="col-md-4">
            <label className="form-label-glass">Current location</label>
            <input
              className="form-control-glass"
              value={form.currentLocation}
              onChange={(e) => update("currentLocation", e.target.value)}
              placeholder="Neighborhood, landmark, etc."
            />
          </div>

          <div className="col-12"><div className="register-form__section-label"><MapPin size={15} strokeWidth={2.2} /> Where can we find support?</div></div>
          <div className="col-12">
            <label className="form-label-glass">Preferred shelter (optional)</label>
            <select
              className="form-control-glass"
              value={form.preferredShelterId}
              onChange={(e) => update("preferredShelterId", e.target.value)}
            >
              <option value="">No preference</option>
              {shelters.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <div className="col-12">
            <div className="register-form__section-label"><Phone size={15} strokeWidth={2.2} /> What support do you need?</div>
            <label className="form-label-glass">What kind of help do you need?</label>
            <div className="needs-grid">
              {NEED_OPTIONS.map((need) => (
                <button
                  type="button"
                  key={need}
                  className={`chip-filter ${form.needs.includes(need) ? "chip-filter--active" : ""}`}
                  onClick={() => toggleNeed(need)}
                >
                  {need}
                </button>
              ))}
            </div>
          </div>

          <div className="col-12">
            <label className="form-label-glass">Anything else aid workers should know?</label>
            <textarea
              className="form-control-glass"
              rows="3"
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
              placeholder="Medical conditions, accessibility needs, children traveling with you, etc."
            />
          </div>
        </div>

        <button type="submit" className="btn btn-beacon btn-lg mt-4 register-form__submit">
          <span>Submit request</span><ClipboardCheck size={18} strokeWidth={2.3} />
        </button>
      </form>
    </div>
  );
}
