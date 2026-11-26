import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BedDouble, MapPin } from "lucide-react";
import BeaconIndicator from "./BeaconIndicator.jsx";

export default function ShelterCard({ shelter }) {
  return (
    <div className="glass-card shelter-card h-100">
      <div className="shelter-card__top">
        <div>
          <span className="shelter-card__eyebrow">Shelter location</span>
          <h3 className="shelter-card__name">{shelter.name}</h3>
        </div>
        <span className="shelter-card__badge"><MapPin size={13} strokeWidth={2.3} /></span>
        <p className="shelter-card__location">{shelter.location}</p>
      </div>

      <div className="shelter-card__indicator">
        <BeaconIndicator occupied={shelter.occupied} capacity={shelter.capacity} />
      </div>

      <div className="shelter-card__services-wrap">
        <p className="shelter-card__section-title">Services available</p>
        <div className="shelter-card__services" aria-label="Shelter services">
          {shelter.services.map((s) => (
            <span className="service-chip" key={s}>
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="shelter-card__footer">
        <span className="shelter-card__capacity"><BedDouble size={14} strokeWidth={2.2} />
          {shelter.occupied} / {shelter.capacity} people
        </span>
        <Link to={`/shelters/${shelter.id}`} className="btn btn-beacon btn-sm">
          <span>View shelter</span><ArrowUpRight size={15} strokeWidth={2.3} />
        </Link>
      </div>
    </div>
  );
}
