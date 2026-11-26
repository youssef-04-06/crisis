import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ClipboardCheck, HeartHandshake, RadioTower, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__panel">
          <div className="footer__inner">
            <div className="footer__brand-group">
              <Link to="/" className="footer__brand-lockup">
                <span className="footer__brand-mark" aria-hidden="true"><ShieldCheck size={20} strokeWidth={2.3} /></span>
                <span className="footer__brand">Haven</span>
              </Link>
              <div className="footer__copy">
                Haven helps people find shelter and support when it matters most.
                Live availability, trusted partners, and community coordination.
              </div>
              <div className="footer__mission"><HeartHandshake size={15} strokeWidth={2.2} /> Built for moments that need care.</div>
            </div>

            <div className="footer__links-group">
              <div className="footer__links-column">
                <h4 className="footer__links-title">Product</h4>
                <Link to="/shelters" className="footer__link"><span>Shelters</span><ArrowRight size={14} /></Link>
                <Link to="/register" className="footer__link"><span>Register</span><ArrowRight size={14} /></Link>
                <Link to="/volunteer" className="footer__link"><span>Volunteer</span><ArrowRight size={14} /></Link>
              </div>
              <div className="footer__links-column">
                <h4 className="footer__links-title">Company</h4>
                <a className="footer__link" href="#"><span>About</span><ArrowRight size={14} /></a>
                <a className="footer__link" href="#"><span>Contact</span><ArrowRight size={14} /></a>
              </div>
            </div>

            <div className="footer__status-group">
              <div className="footer__status">
                <span className="footer__status-dot" />
                <span><strong>Live updates</strong><small>Community network online</small></span>
                <RadioTower size={17} strokeWidth={2.2} />
              </div>
              <div className="footer__support">
                <span className="footer__support-icon"><ClipboardCheck size={18} strokeWidth={2.2} /></span>
                <span><strong>Need immediate assistance?</strong><small>Tell aid workers what you need.</small></span>
                <Link to="/register" aria-label="Register for help"><ArrowRight size={18} strokeWidth={2.3} /></Link>
              </div>
            </div>
          </div>

          <div className="footer__legal">© {new Date().getFullYear()} Haven. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
