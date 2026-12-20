import { useState } from "react";
import { Link } from "react-router-dom";
import "./index.css";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="mb-footer">
      <div className="mb-footer-inner">
        <div>
          <img
            className="mb-footer-logo-raw"
            src="/img/Gemini_Generated_Image (1).jpg"
            alt="MediBridge emblem on warm brown card"
          />
          <h3 className="h5 text-white fw-bold mb-2">MediBridge</h3>
          <p className="small mb-0" style={{ color: "rgba(230,239,236,0.78)" }}>
            Providing a safe passage to better health through calm, connected telehealth care.
          </p>
        </div>

        <div>
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/appointment">Book Appointment</Link></li>
            <li><Link to="/services/primary-care">Primary Care</Link></li>
            <li><Link to="/services/dental-care">Dental Care</Link></li>
          </ul>
        </div>

        <div>
          <h4>Care Tracks</h4>
          <ul>
            <li><Link to="/services/diagnostics-surgery">Diagnostics &amp; Surgery</Link></li>
            <li><Link to="/services/telehealth-triage">Virtual Triage</Link></li>
            <li><a href="#speciality">Specialists</a></li>
            <li><a href="#status">Live Status</a></li>
          </ul>
        </div>

        <div>
          <h4>Health Updates</h4>
          <p className="small mb-3" style={{ color: "rgba(230,239,236,0.78)" }}>
            Clinic availability and seasonal wellness notes—never spam.
          </p>
          <form onSubmit={handleSubmit} className="d-grid gap-2">
            <input
              type="email"
              required
              className="form-control"
              placeholder="you@example.com"
              aria-label="Email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubscribed(false);
              }}
            />
            <button type="submit" className="btn btn-success fw-semibold">
              Subscribe
            </button>
            {subscribed && (
              <small className="text-white bg-success bg-opacity-75 px-2 py-1 rounded">
                You&apos;re subscribed to MediBridge updates.
              </small>
            )}
          </form>
        </div>
      </div>

      <div className="mb-footer-bottom">
        <span>© {new Date().getFullYear()} MediBridge Health. All rights reserved.</span>
        <span>Built for responsive, accessible care across every screen.</span>
      </div>
    </footer>
  );
}