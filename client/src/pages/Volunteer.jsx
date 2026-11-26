import React, { useState } from "react";
import { ArrowRight, CalendarDays, CheckCircle2, ClipboardCheck, HeartHandshake, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import api from "../api.js";

const SKILL_OPTIONS = ["First Aid", "Medical Assistance", "Search & Rescue", "Shelter Management", "Food Distribution", "Transportation", "Psychological Support", "Child Care", "Logistics", "Other"];
const IMPACT_STATS = [
  { value: "150+", label: "Registered Volunteers" },
  { value: "30+", label: "Emergency Shelters Supported" },
  { value: "2,500+", label: "People Assisted" },
  { value: "24/7", label: "Community Support" },
];

export default function Volunteer() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "", dob: "", address: "", city: "", homeAddress: "",
    skills: [], availability: "", emergencyContactName: "", emergencyRelationship: "",
    emergencyPhone: "", additionalInfo: "",
  });

  function update(field, value) {
    setForm((previous) => ({ ...previous, [field]: value }));
  }

  function toggleSkill(skill) {
    setForm((previous) => ({
      ...previous,
      skills: previous.skills.includes(skill)
        ? previous.skills.filter((item) => item !== skill)
        : [...previous.skills, skill],
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await api.post("/volunteers", form);
      setSubmitted(true);
    } catch {
      setError("We could not submit your volunteer request right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="volunteer-page">
      <section className="hero volunteer-hero volunteer-page__hero">
        <div className="container">
          <div className="row align-items-center min-vh-hero">
            <div className="col-lg-6 volunteer-hero__left">
              <p className="eyebrow volunteer-hero__eyebrow"><HeartHandshake size={14} strokeWidth={2.2} /> Volunteer Network</p>
              <h1 className="hero__title">Become part of <span className="hero__accent">the response.</span></h1>
              <p className="hero__subtitle">Together, we can make a difference during emergencies. Join our volunteer network and help provide support to families, shelters, and emergency response teams when your community needs it most.</p>
              <div className="hero__actions"><a href="#volunteer-registration" className="btn btn-beacon btn-lg"><span>Register now</span><ArrowRight size={17} strokeWidth={2.4} /></a></div>
              <div className="hero__notes"><span><UsersRound size={14} strokeWidth={2.2} /> Support families</span><span><ShieldCheck size={14} strokeWidth={2.2} /> Respond safely</span><span><HeartHandshake size={14} strokeWidth={2.2} /> Strengthen community</span></div>
            </div>
            <div className="col-lg-6 volunteer-hero__right">
              <div className="glass-card volunteer-hero__panel">
                <div className="volunteer-hero__topline"><span className="volunteer-hero__live-dot" /> Community response network <span>Live</span></div>
                <div className="volunteer-hero__kicker"><Sparkles size={13} strokeWidth={2.2} /> Emergency Support</div>
                <h3>Your time can become someone’s next safe step.</h3>
                <p className="volunteer-hero__lead">Every volunteer action helps families recover faster during crisis events.</p>
                <div className="volunteer-reason-list">
                  <div className="volunteer-reason-item"><span className="volunteer-reason-item__icon"><UsersRound size={17} strokeWidth={2.2} /></span><h4>Support Families</h4><p>Help distribute food, water, clothing, and essential supplies to displaced people.</p></div>
                  <div className="volunteer-reason-item"><span className="volunteer-reason-item__icon"><ShieldCheck size={17} strokeWidth={2.2} /></span><h4>Assist Emergency Teams</h4><p>Work alongside emergency responders in shelters, logistics, and community support.</p></div>
                  <div className="volunteer-reason-item"><span className="volunteer-reason-item__icon"><HeartHandshake size={17} strokeWidth={2.2} /></span><h4>Strengthen the Community</h4><p>Your contribution helps create a safer and more resilient community during crises.</p></div>
                </div>
                <div className="volunteer-hero__mini-stats"><div><strong>150+</strong><span>Active volunteers</span></div><div><strong>2,500+</strong><span>People assisted</span></div><div><strong>24/7</strong><span>Community coverage</span></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--media volunteer-media"><div className="container"><div className="media-grid media-grid--volunteer">
        <article className="media-card"><img src="/images/community/volunteer-aid.jpg" alt="Volunteers planning emergency support" loading="lazy" /><div className="media-card__overlay"><h3>Prepared teams</h3><p>Training and planning help volunteers respond safely and effectively.</p></div></article>
        <article className="media-card"><img src="/images/community/family-relief.jpg" alt="Community members receiving support" loading="lazy" /><div className="media-card__overlay"><h3>Community impact</h3><p>Every assignment supports families through difficult moments.</p></div></article>
      </div></div></section>

      <section className="section volunteer-form-section" id="volunteer-registration"><div className="container">
        <div className="page__header page__header--compact volunteer-form-header"><div className="eyebrow"><ClipboardCheck size={14} strokeWidth={2.2} /> Volunteer Registration</div><h2>Bring your skills, <span>make an impact.</span></h2><p>Complete your profile and our coordination team will connect you with training and assignments based on your availability.</p></div>
        {submitted && <div className="alert-glass volunteer-alert-success mb-4">Thank you for registering. Our coordination team will contact you soon. Staff can now review your profile in the dashboard.</div>}
        <form className="glass-card form-glass volunteer-form" onSubmit={handleSubmit}>
          {error && <div className="alert-glass alert-glass--danger mb-2">{error}</div>}
          <div className="volunteer-form__intro"><span><CalendarDays size={18} strokeWidth={2.2} /></span><strong>Build your volunteer profile</strong><small>We use your availability and skills to find the right assignment.</small></div>
          <div className="row g-3">
            <div className="col-md-6"><label className="form-label-glass">Full Name</label><input className="form-control-glass" value={form.fullName} onChange={(event) => update("fullName", event.target.value)} required /></div>
            <div className="col-md-6"><label className="form-label-glass">Email Address</label><input type="email" className="form-control-glass" value={form.email} onChange={(event) => update("email", event.target.value)} required /></div>
            <div className="col-md-4"><label className="form-label-glass">Phone Number</label><input className="form-control-glass" value={form.phone} onChange={(event) => update("phone", event.target.value)} required /></div>
            <div className="col-md-4"><label className="form-label-glass">Date of Birth</label><input type="date" className="form-control-glass" value={form.dob} onChange={(event) => update("dob", event.target.value)} required /></div>
            <div className="col-md-4"><label className="form-label-glass">City</label><input className="form-control-glass" value={form.city} onChange={(event) => update("city", event.target.value)} required /></div>
            <div className="col-md-6"><label className="form-label-glass">Address</label><input className="form-control-glass" value={form.address} onChange={(event) => update("address", event.target.value)} /></div>
            <div className="col-md-6"><label className="form-label-glass">Home Address</label><input className="form-control-glass" value={form.homeAddress} onChange={(event) => update("homeAddress", event.target.value)} /></div>
          </div>
          <hr className="volunteer-divider" />
          <div className="volunteer-form__block"><h3>Skills</h3><div className="volunteer-skill-grid">{SKILL_OPTIONS.map((skill) => <label key={skill} className="volunteer-option-card"><input type="checkbox" checked={form.skills.includes(skill)} onChange={() => toggleSkill(skill)} /><span>{skill}</span></label>)}</div></div>
          <hr className="volunteer-divider" />
          <div className="volunteer-form__block"><h3>Availability</h3><div className="volunteer-availability">{["Full Time", "Part Time", "Weekends", "On Call"].map((choice) => <label key={choice} className="volunteer-option-card"><input type="radio" name="availability" checked={form.availability === choice} onChange={() => update("availability", choice)} /><span>{choice}</span></label>)}</div></div>
          <hr className="volunteer-divider" />
          <div className="volunteer-form__block"><h3>Emergency Contact</h3><div className="row g-3"><div className="col-md-4"><label className="form-label-glass">Contact Name</label><input className="form-control-glass" value={form.emergencyContactName} onChange={(event) => update("emergencyContactName", event.target.value)} /></div><div className="col-md-4"><label className="form-label-glass">Relationship</label><input className="form-control-glass" value={form.emergencyRelationship} onChange={(event) => update("emergencyRelationship", event.target.value)} /></div><div className="col-md-4"><label className="form-label-glass">Phone Number</label><input className="form-control-glass" value={form.emergencyPhone} onChange={(event) => update("emergencyPhone", event.target.value)} /></div></div></div>
          <hr className="volunteer-divider" />
          <div className="volunteer-form__block"><h3>Additional Information</h3><label className="form-label-glass">Tell us about your experience or anything you would like us to know.</label><textarea rows="5" className="form-control-glass" value={form.additionalInfo} onChange={(event) => update("additionalInfo", event.target.value)} /></div>
          <div className="volunteer-form__actions"><button type="submit" className="btn btn-beacon btn-lg" disabled={submitting}><span>{submitting ? "Submitting..." : "Become a Volunteer"}</span><ArrowRight size={18} strokeWidth={2.3} /></button></div>
        </form>
      </div></section>

      <section className="section section--features volunteer-page__closing"><div className="container volunteer-extra-grid">
        <div className="glass-card volunteer-requirements"><div className="volunteer-section__head"><div className="volunteer-section__eyebrow">Eligibility</div><h3>Volunteer Requirements</h3></div><div className="volunteer-requirement-list">{["Be at least 18 years old.", "Be physically and mentally able to volunteer.", "Follow emergency safety procedures.", "Respect the privacy of affected individuals.", "Be available for training if required."].map((item, index) => <article key={item} className="volunteer-requirement-card"><span className="volunteer-requirement-card__index">{String(index + 1).padStart(2, "0")}</span><p>{item}</p></article>)}</div></div>
        <div className="glass-card volunteer-impact"><div className="volunteer-section__head"><div className="volunteer-section__eyebrow">Community Results</div><h3>Our Impact</h3></div><div className="stats-grid volunteer-impact__grid">{IMPACT_STATS.map((item) => <article className="stat-card volunteer-impact__card" key={item.label}><div className="stat-card__value volunteer-impact__value">{item.value}</div><div className="stat-card__label volunteer-impact__label">{item.label}</div></article>)}</div></div>
      </div></section>
    </div>
  );
}
