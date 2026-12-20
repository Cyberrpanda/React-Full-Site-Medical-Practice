import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./footer";
import "./index.css";

const SERVICE_PAGES = {
  "primary-care": {
    kicker: "Primary Care Hub",
    title: "Longitudinal wellness & preventive medicine",
    summary:
      "Annual physical reviews, medication reconciliation, and personalized metabolic plans led by our care team.",
    heroImg: "/img/about.jpg",
    heroAlt: "Primary care physicians standing together",
    highlights: [
      "Baseline vitals & blood-pressure action plans",
      "Medication interaction checks & renewals",
      "Direct referrals when imaging is required",
    ],
    gallery: [
      {
        img: "/img/carousel-2.jpg",
        title: "Team Care Conferences",
        caption: "Multi-doctor case reviews for complex histories.",
      },
      {
        img: "/img/accuray-5VkNa1LrS8A-unsplash.webp",
        title: "Dedicated Care Coordinators",
        caption: "Clinicians reviewing patient histories and next-step plans together.",
      },
      {
        img: "/img/vitaly-gariev-E0xu1n9yiPk-unsplash.webp",
        title: "One-on-One Consultations",
        caption: "Direct clinician check-ins with hands-on symptom review and clear recovery guidance.",
      },
    ],
  },
  "dental-care": {
    kicker: "Dental & Cosmetic Hub",
    title: "Restorative dentistry & smile planning",
    summary:
      "Compare baseline vs. post-treatment outcomes, review transparent package tiers, and plan chairside visits.",
    heroImg: "/img/service-4.jpg",
    heroAlt: "Dental smile outcome",
    highlights: [
      "Digital shade & alignment consultations",
      "Enamel protection & sensitivity protocols",
      "Transparent tier comparisons before booking",
    ],
    gallery: [
      {
        img: "/img/before.jpg",
        title: "Initial Assessment",
        caption: "Enamel & gum-line documentation.",
      },
      {
        img: "/img/after.jpg",
        title: "Post-Care Result",
        caption: "Balanced aesthetics with functional bite alignment.",
      },
      {
        img: "/img/price-1.jpg",
        title: "Tier 1: Hygiene & Whitening",
        caption: "Routine scaling, polish, and sensitivity care.",
      },
      {
        img: "/img/price-2.jpg",
        title: "Tier 2: Restorative Bonding",
        caption: "Targeted repair for chips and wear.",
      },
      {
        img: "/img/price-3.jpg",
        title: "Tier 3: Full Smile Plan",
        caption: "Staged clinical care with check-in milestones.",
      },
      {
        img: "/img/accuray-AaVTg7jXUew-unsplash.webp",
        title: "Specialist Care Reviews",
        caption: "Coordinated treatment consults and written follow-up plans for restorative cases.",
      },
    ],
  },
  "diagnostics-surgery": {
    kicker: "Diagnostics & Surgery Hub",
    title: "Lab precision & surgical coordination",
    summary:
      "From pre-operative clearance to laboratory workflows, every step is documented before you enter a facility.",
    heroImg: "/img/surgery.jpg",
    heroAlt: "Surgical team in operating suite",
    highlights: [
      "Pre-op lab checklists & anesthesia readiness",
      "Pathology and biomarker tracking",
      "Post-surgical wound & recovery milestones",
    ],
    gallery: [
      {
        img: "/img/doctors-first.jpg",
        title: "Operating Team",
        caption: "Coordinated surgical checklists and sterile protocols.",
      },
      {
        img: "/img/doctors.jpg",
        title: "Clinical Monitoring",
        caption: "Real-time vitals and recovery handoffs.",
      },
      {
        img: "/img/irwan-rbDE93-0hHs-unsplash.jpg",
        title: "Imaging & Telemetry",
        caption: "High-resolution diagnostics and remote specialist review.",
      },
      {
        img: "/img/national-cancer-institute-KrsoedfRAf4-unsplash.webp",
        title: "Surgical Precision Teams",
        caption: "Collaborative specialists overseeing every procedural stage.",
      },
    ],
  },
  "telehealth-triage": {
    kicker: "Telehealth & Recovery Hub",
    title: "Same-day triage & structured recovery",
    summary:
      "Get rapid guidance on sudden symptoms, minor sprains, and post-visit check-ins without sitting in a crowded lobby.",
    heroImg: "/img/carousel-1.jpg",
    heroAlt: "Telehealth consultation setup",
    highlights: [
      "Symptom severity screening in minutes",
      "Red-flag escalation to emergency care",
      "Day-3, Day-7, and Day-14 recovery check-ins",
    ],
    gallery: [
      {
        img: "/img/service-2.jpg",
        title: "Guided Exams",
        caption: "Camera-assisted checks with clinician prompts.",
      },
      {
        img: "/img/service-3.jpg",
        title: "Pediatric & Family Triage",
        caption: "Calm intake designed for anxious patients.",
      },
      {
        img: "/img/vitaly-gariev-2kopEHjST-g-unsplash.webp",
        title: "Clinician Review Desk",
        caption: "Rapid digital chart checks and coordinated care follow-ups.",
      },
    ],
  },
};

export default function ServiceDetail({ slug }) {
  const data = SERVICE_PAGES[slug] || SERVICE_PAGES["primary-care"];

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [slug]);

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar />

      <main className="flex-grow-1">
        <section className="mb-service-hero">
          <div className="mb-service-hero-inner">
            <div>
              <span className="mb-kicker">{data.kicker}</span>
              <h1 className="display-6 fw-bold mb-3">{data.title}</h1>
              <p className="lead text-body-secondary mb-4">{data.summary}</p>
              <ul className="list-unstyled d-grid gap-2 mb-4">
                {data.highlights.map((item) => (
                  <li key={item}>✓ {item}</li>
                ))}
              </ul>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/appointment" className="btn btn-success px-4 py-2 fw-semibold">
                  Book This Service
                </Link>
                <Link to="/home" className="btn btn-outline-secondary px-4 py-2 fw-semibold">
                  Back to Overview
                </Link>
              </div>
            </div>
            <img src={data.heroImg} alt={data.heroAlt} />
          </div>
        </section>

        <section className="mb-section">
          <h2 className="h3 fw-bold mb-4">Inside this pathway</h2>
          <div className="mb-gallery-grid">
            {data.gallery.map((item) => (
              <article key={item.title} className="mb-gallery-card">
                <img src={item.img} alt={item.title} />
                <div className="p-3">
                  <h3 className="h6 fw-bold mb-1">{item.title}</h3>
                  <p className="small text-body-secondary mb-0">{item.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <section id="footer">
        <Footer />
      </section>
    </div>
  );
}