import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, BedDouble, MapPin, Phone, UsersRound } from "lucide-react";
import api from "../api.js";
import BeaconIndicator from "../components/BeaconIndicator.jsx";
import fallbackShelters from "../data/fallbackShelters.js";

export default function ShelterDetail() {
  const { id } = useParams();
  const [shelter, setShelter] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/shelters/${id}`)
      .then((res) => {
        if (res.data && typeof res.data === "object" && !Array.isArray(res.data)) setShelter(res.data);
        else throw new Error("Shelter API returned an invalid response.");
      })
      .catch(() => {
        const savedShelter = fallbackShelters.find((item) => item.id === id);
        if (savedShelter) setShelter(savedShelter);
        else setError("This shelter could not be found.");
      });
  }, [id]);

  if (error) return <div className="container page"><div className="alert-glass alert-glass--danger">{error}</div></div>;
  if (!shelter) return <div className="container page"><p className="text-muted-glass">Loading…</p></div>;

  const availableSpaces = Math.max(shelter.capacity - shelter.occupied, 0);
  const occupancy = shelter.capacity > 0 ? Math.round((shelter.occupied / shelter.capacity) * 100) : 0;

  return (
    <div className="container page shelter-detail-page">
      <Link to="/shelters" className="back-link"><ArrowLeft size={16} /> All shelters</Link>

      <div className="shelter-detail">
        <div className="shelter-detail__header">
          <div className="shelter-detail__identity">
            <span className="eyebrow">Emergency shelter</span>
            <h1 className="shelter-detail__title">
              {shelter.name === "Sibline Shelter" ? (
                <><span className="shelter-detail__title-base">Sibline</span> <span className="shelter-detail__title-accent">Shelter</span></>
              ) : shelter.name}
            </h1>
            <p className="shelter-detail__location"><MapPin size={17} /> {shelter.location}</p>
          </div>
          <div className="shelter-detail__live-status">
            <span className="shelter-detail__live-label">Live availability</span>
            <BeaconIndicator occupied={shelter.occupied} capacity={shelter.capacity} size="lg" />
          </div>
        </div>

        <div className="shelter-detail__stats">
          <div className="status-card status-card--accent">
            <span><BedDouble size={14} /> Available spaces</span>
            <strong>{availableSpaces}</strong>
            <small>of {shelter.capacity} total spaces</small>
          </div>
          <div className="status-card">
            <span><UsersRound size={14} /> Current occupancy</span>
            <strong>{occupancy}%</strong>
            <small>{shelter.occupied} people currently registered</small>
          </div>
        </div>

        <div className="shelter-detail__meta shelter-section--grid">
          <section className="shelter-section">
            <p className="shelter-section__kicker">What is available</p>
            <h2 className="shelter-section__title">Services available</h2>
            <div className="shelter-card__services">
              {shelter.services.map((service) => <span className="service-chip" key={service}>{service}</span>)}
            </div>
          </section>
          <section className="shelter-section">
            <p className="shelter-section__kicker">Get in touch</p>
            <h2 className="shelter-section__title">Contact</h2>
            <p className="shelter-section__contact"><Phone size={17} /> {shelter.contact || "Contact details unavailable"}</p>
            <p className="shelter-section__text">{shelter.notes}</p>
          </section>
        </div>

        <div className="shelter-detail__actions">
          <Link to={`/register?shelter=${shelter.id}`} className="btn btn-beacon btn-lg">
            Register and request this shelter
          </Link>
          <Link to="/shelters" className="btn btn-beacon-outline btn-lg">Explore other shelters</Link>
        </div>
      </div>
    </div>
  );
}
