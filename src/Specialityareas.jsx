import { useState } from "react";
import { Link } from "react-router-dom";
import "./index.css";

const STAFF = [
  {
    name: "Dr. Hannah Lindqvist, MD",
    role: "Lead Internal Medicine",
    dept: "Primary Care",
    img: "/img/team-1.jpg",
    bio: "12+ years managing cardiometabolic health, preventive screening, and longitudinal telehealth plans.",
  },
  {
    name: "Dr. Tariq Al-Mansoor, MD",
    role: "Acute & Sports Recovery",
    dept: "Primary Care",
    img: "/img/team-5.jpg",
    bio: "Guides musculoskeletal rehab, return-to-activity protocols, and urgent virtual assessments.",
  },
  {
    name: "Dr. Priya Nair, DDS",
    role: "Restorative & Aesthetic Dentistry",
    dept: "Dental",
    img: "/img/team-4.jpg",
    bio: "Leads smile-restoration planning, enamel care, and digital aligner follow-ups.",
  },
  {
    name: "Dr. Amara Osei, DDS",
    role: "Oral Diagnostics & Preventive Care",
    dept: "Dental",
    img: "/img/fotos-H9lg5Noj660-unsplash.webp",
    bio: "Specializes in preventive dental screenings, periodontal health, and patient comfort protocols.",
  },
  {
    name: "Dr. David Okafor, FACS",
    role: "Minimally Invasive Surgery",
    dept: "Surgery",
    img: "/img/team-3.jpg",
    bio: "Focuses on outpatient procedures, pre-operative clearance, and structured post-op recovery.",
  },
  {
    name: "Dr. Sofia Morales, MD",
    role: "Surgical Planning & Recovery",
    dept: "Surgery",
    img: "/img/humberto-chavez-FVh_yqLR9eA-unsplash.webp",
    bio: "Coordinates peri-operative evaluations, surgical checklists, and compassionate post-procedure care.",
  },
  {
    name: "Dr. Claire Beaumont, MD",
    role: "Chief Triage & Diagnostics",
    dept: "Diagnostics",
    img: "/img/team-2.jpg",
    bio: "Specializes in rapid lab interpretation, remote clinical intake, and multi-specialty care routing.",
  },
  {
    name: "Dr. Lucas Bennett, MD",
    role: "Clinical Imaging & Biomarkers",
    dept: "Diagnostics",
    img: "/img/vitaly-gariev-XqMo4OlBnh0-unsplash.webp",
    bio: "Leads diagnostic panel reviews, imaging coordination, and evidence-based care escalation.",
  },
  {
    name: "Marcus Silva, RN, BSN",
    role: "Head Nurse — Acute & Triage",
    dept: "Nurses",
    img: "/img/bruno-rodrigues-279xIHymPYY-unsplash.webp",
    bio: "Directs same-day patient intake, bedside-to-telehealth transitions, and rapid clinical response.",
  },
  {
    name: "Elena Navarro, RN, MSN",
    role: "Head Nurse — Care Coordination",
    dept: "Nurses",
    img: "/img/ocho-artex-media-rm7rZYdl3rY-unsplash.webp",
    bio: "Champions continuity of care, medication education, and post-visit patient recovery check-ins.",
  },
];

const DEPTS = ["All", "Primary Care", "Dental", "Surgery", "Diagnostics", "Nurses"];

export default function Speciality() {
  const [activeDept, setActiveDept] = useState("All");

  const visibleStaff =
    activeDept === "All"
      ? STAFF.filter((member) => member.dept !== "Nurses")
      : STAFF.filter((member) => member.dept === activeDept);

  const isSplitDepartment = activeDept !== "All";

  return (
    <div className="mb-section">
      <div className="mb-section-header">
        <span className="mb-kicker">Clinical Faculty</span>
        <h2 className="mb-section-title">Board-certified specialists &amp; head nurses</h2>
        <p className="mb-section-sub">
          Hover any profile card to review focus areas, or filter by department before booking.
        </p>
      </div>

      <div className="mb-filter-row" role="tablist" aria-label="Filter clinical team by department">
        {DEPTS.map((dept) => (
          <button
            key={dept}
            type="button"
            role="tab"
            aria-selected={activeDept === dept}
            className={`mb-filter-btn ${activeDept === dept ? "active" : ""}`}
            onClick={() => setActiveDept(dept)}
          >
            {dept}
          </button>
        ))}
      </div>

      {activeDept === "Nurses" && (
        <div className="mb-nurses-banner">
          <span className="mb-kicker mb-1">Star Nursing Team</span>
          <h3 className="h5 fw-bold mb-2">Guided by compassionate clinical leadership</h3>
          <p className="small text-body-secondary mb-0">
            Our head nurses bridge every consultation—from calm intake triage and vitals tracking
            to clear medication guidance and structured recovery follow-ups.
          </p>
        </div>
      )}

      <div
        className={`mb-doctors-grid ${isSplitDepartment ? "mb-doctors-grid--split" : ""}`}
      >
        {visibleStaff.map((member) => (
          <article key={member.name} className="mb-doctor-card">
            <div className="mb-doctor-media">
              <img
                src={member.img}
                alt={member.name}
                loading="lazy"
                decoding="async"
              />
              <div className="mb-doctor-overlay">
                <p className="small mb-2">{member.bio}</p>
                <Link to="/appointment" className="btn btn-sm btn-light fw-semibold">
                  Book Consultation
                </Link>
              </div>
            </div>
            <div className="mb-doctor-body">
              <span className="mb-service-pill">{member.dept}</span>
              <h3 className="h5 fw-bold mb-1">{member.name}</h3>
              <p className="small text-body-secondary mb-0">{member.role}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}