import React from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  BrainCircuit,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Gauge,
  LockKeyhole,
  MapPin,
  RadioTower,
  Send,
  ShieldCheck,
  UsersRound,
} from "lucide-react";

export default function Home() {
  return (
    <>
      <section className="hero home-hero">
        <div className="container">
          <div className="row align-items-center min-vh-hero">
            <div className="col-lg-6">
              <p className="eyebrow home-hero__eyebrow">A calmer way forward</p>
              <h1 className="hero__title">
                Find safety, <span className="hero__accent">right now.</span>
              </h1>
              <p className="hero__subtitle">
                Haven shows which shelters near you have room right now, and lets
                you tell aid workers exactly what you and your family need —
                food, medical care, water, or a place to sleep.
              </p>
              <div className="hero__actions">
                <Link to="/shelters" className="btn btn-beacon btn-lg">
                  <span>See open shelters</span>
                  <ArrowRight size={17} strokeWidth={2.4} aria-hidden="true" />
                </Link>
                <Link to="/register" className="btn btn-beacon-outline btn-lg">
                  <span>Register for help</span>
                  <ClipboardCheck size={17} strokeWidth={2.3} aria-hidden="true" />
                </Link>
              </div>
              <div className="hero__stats-bar">
                <div className="hero__stat hero__stat--people">
                  <span className="hero__stat-kicker">Community reach</span>
                  <div className="hero__stat-heading">
                    <span>10K+</span>
                    <UsersRound size={16} strokeWidth={2.2} aria-hidden="true" />
                  </div>
                  <p>People matched</p>
                  <span className="hero__stat-bar"><span style={{ width: "78%" }} /></span>
                </div>
                <div className="hero__stat hero__stat--accuracy">
                  <span className="hero__stat-kicker">Reliable matching</span>
                  <div className="hero__stat-heading">
                    <span>98%</span>
                    <Gauge size={16} strokeWidth={2.2} aria-hidden="true" />
                  </div>
                  <p>Match accuracy</p>
                  <span className="hero__stat-bar"><span style={{ width: "98%" }} /></span>
                </div>
                <div className="hero__stat hero__stat--support">
                  <span className="hero__stat-kicker">Always connected</span>
                  <div className="hero__stat-heading">
                    <span>24/7</span>
                    <Clock3 size={16} strokeWidth={2.2} aria-hidden="true" />
                  </div>
                  <p>Live support</p>
                  <span className="hero__stat-bar"><span style={{ width: "100%" }} /></span>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="glass-card hero__panel hero__panel--highlight">
                <div className="home-hero__panel-topline">
                  <span className="home-hero__live-dot" aria-hidden="true" />
                  <span>Live response network</span>
                  <span className="home-hero__panel-time">Updated now</span>
                </div>
                <div className="home-hero__panel-heading">
                  <div>
                    <p className="hero__panel-label">Your next safe step</p>
                    <h2>Support is closer than it feels.</h2>
                  </div>
                  <span className="home-hero__panel-orb" aria-hidden="true"><ShieldCheck size={21} strokeWidth={2.2} /></span>
                </div>
                <div className="home-hero__network-line" aria-hidden="true">
                  <span /><span /><span /><span /><span />
                </div>
                <div className="home-hero__availability">
                  <div className="home-hero__availability-head">
                    <span>Nearby capacity</span>
                    <strong>3 locations</strong>
                  </div>
                  <div className="home-hero__availability-row home-hero__availability-row--active">
                    <span className="home-hero__availability-marker"><MapPin size={13} strokeWidth={2.4} /></span>
                    <span className="home-hero__availability-name"><strong>North District Shelter</strong><small>18 beds available</small></span>
                    <span className="home-hero__availability-value">72%</span>
                    <span className="home-hero__availability-track"><span style={{ width: "72%" }} /></span>
                  </div>
                  <div className="home-hero__availability-row">
                    <span className="home-hero__availability-marker"><MapPin size={13} strokeWidth={2.4} /></span>
                    <span className="home-hero__availability-name"><strong>Community Hall</strong><small>9 beds available</small></span>
                    <span className="home-hero__availability-value">46%</span>
                    <span className="home-hero__availability-track"><span style={{ width: "46%" }} /></span>
                  </div>
                  <div className="home-hero__availability-row">
                    <span className="home-hero__availability-marker"><MapPin size={13} strokeWidth={2.4} /></span>
                    <span className="home-hero__availability-name"><strong>Harbor Support Hub</strong><small>4 beds available</small></span>
                    <span className="home-hero__availability-value">28%</span>
                    <span className="home-hero__availability-track"><span style={{ width: "28%" }} /></span>
                  </div>
                </div>
                <div className="home-hero__panel-grid">
                  <div className="home-hero__signal-card">
                    <span className="home-hero__signal-icon"><MapPin size={16} strokeWidth={2.2} /></span>
                    <span><strong>Nearby options</strong><small>Matched by location</small></span>
                  </div>
                  <div className="home-hero__signal-card">
                    <span className="home-hero__signal-icon"><BedDouble size={16} strokeWidth={2.2} /></span>
                    <span><strong>Open capacity</strong><small>Checked in real time</small></span>
                  </div>
                </div>
                <div className="home-hero__panel-footer">
                  <span><Activity size={14} strokeWidth={2.3} /> Coordinated by local teams</span>
                  <ArrowUpRight size={16} strokeWidth={2.3} aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--media home-community">
        <div className="container">
          <div className="section__header">
            <p className="section__tag home-community__tag">Real Communities</p>
            <h2 className="section__title home-community__title">
              Response that feels human, <span>not just technical.</span>
            </h2>
            <p className="section__subtitle home-community__subtitle">
              Haven supports people in real moments, with coordinated shelter operations,
              volunteer action, and resource delivery.
            </p>
          </div>

          <div className="media-grid">
            <article className="media-card media-card--featured">
              <img
                src="/images/community/family-relief.jpg"
                alt="Children gathered together in a community relief setting"
                loading="lazy"
              />
              <span className="home-community__card-index">01 / 03</span>
              <div className="media-card__overlay">
                <h3>Family-first response</h3>
                <p>Fast coordination between shelter teams and aid workers on the ground.</p>
              </div>
            </article>

            <article className="media-card">
              <img
                src="/images/community/volunteer-aid.jpg"
                alt="Volunteers delivering essential supplies to a neighborhood"
                loading="lazy"
              />
              <span className="home-community__card-index">02 / 03</span>
              <div className="media-card__overlay">
                <h3>Volunteer power</h3>
                <p>Community support helps deliver food, water, care, and protection quickly.</p>
              </div>
            </article>

            <article className="media-card">
              <img
                src="/images/community/ops-coordination.jpg"
                alt="Community partners coordinating support together"
                loading="lazy"
              />
              <span className="home-community__card-index">03 / 03</span>
              <div className="media-card__overlay">
                <h3>Connected communities</h3>
                <p>Clear information helps neighbors move together with confidence.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--features home-features">
        <div className="container">
          <div className="section__header">
            <p className="section__tag home-features__tag">AI-driven incident intelligence</p>
            <h2 className="section__title home-features__title">Tools that turn uncertainty into <span>clear action.</span></h2>
            <p className="section__subtitle">
              Haven combines intelligent shelter discovery with easy-to-use tools for
              families, volunteers, and staff during emergencies.
            </p>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-card__icon"><BrainCircuit size={24} strokeWidth={2.1} /></div>
              <div className="feature-card__tag">AI predictor</div>
              <h3 className="feature-card__title">Instant AI matching</h3>
              <p className="feature-card__text">
                Our matching engine prioritizes shelter space based on your needs,
                location, and urgency.
              </p>
            </article>
            <article className="feature-card">
              <div className="feature-card__icon"><LockKeyhole size={24} strokeWidth={2.1} /></div>
              <div className="feature-card__tag">Secure model</div>
              <h3 className="feature-card__title">Trusted, secure data</h3>
              <p className="feature-card__text">
                Shelter availability and volunteer updates are protected and
                verified for campus safety.
              </p>
            </article>
            <article className="feature-card">
              <div className="feature-card__icon"><RadioTower size={24} strokeWidth={2.1} /></div>
              <div className="feature-card__tag">Real-time feed</div>
              <h3 className="feature-card__title">Live availability</h3>
              <p className="feature-card__text">
                See which sites have room, what resources are offered, and where
                help is arriving next.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--workflow home-workflow">
        <div className="container">
          <div className="section__header">
            <p className="section__tag home-workflow__tag">AI-assisted response flow</p>
            <h2 className="section__title home-workflow__title">Three steps toward <span>safer ground.</span></h2>
            <p className="section__subtitle">
              A simple flow that keeps people moving to safety while giving staff
              the context they need.
            </p>
          </div>
          <div className="workflow-grid">
            <div className="workflow-card">
              <div className="workflow-card__topline"><span className="workflow-card__step">01</span><span>Start here</span></div>
              <div className="workflow-card__icon"><MapPin size={19} strokeWidth={2.2} /></div>
              <h3 className="workflow-card__title">Share your needs</h3>
              <p className="workflow-card__copy">
                Tell Haven your location and the kind of help you need so the system can route you quickly.
              </p>
            </div>
            <div className="workflow-card">
              <div className="workflow-card__topline"><span className="workflow-card__step">02</span><span>Find your match</span></div>
              <div className="workflow-card__icon"><Send size={19} strokeWidth={2.2} /></div>
              <h3 className="workflow-card__title">Get matched to shelter</h3>
              <p className="workflow-card__copy">
                Haven finds open space nearby and notifies you with the best options.
              </p>
            </div>
            <div className="workflow-card">
              <div className="workflow-card__topline"><span className="workflow-card__step">03</span><span>Move with confidence</span></div>
              <div className="workflow-card__icon"><CheckCircle2 size={19} strokeWidth={2.2} /></div>
              <h3 className="workflow-card__title">Arrive with confidence</h3>
              <p className="workflow-card__copy">
                Receive arrival details, service info, and any volunteer support available.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
