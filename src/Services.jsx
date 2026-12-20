import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./index.css";

const SERVICES = [
  {
    to: "/services/primary-care",
    img: "/img/undraw_Doctors_p6aq (1).png",
    alt: "Primary care physicians",
    tag: "Primary Care",
    title: "Comprehensive Consultations",
    description:
      "Preventive wellness visits, hypertension tracking, and structured care plans with board-certified physicians.",
  },
  {
    to: "/services/dental-care",
    img: "/img/undraw_Interview_re_e5jn (1).png",
    alt: "Dental and oral care consult",
    tag: "Dental & Cosmetic",
    title: "Restorative & Dental Care",
    description:
      "Aligner reviews, enamel restoration planning, hygiene consults, and before-and-after treatment guidance.",
  },
  {
    to: "/services/diagnostics-surgery",
    img: "/img/undraw_medical_care_movn (1).png",
    alt: "Surgical and diagnostic coordination",
    tag: "Surgery & Labs",
    title: "Diagnostics & Surgical Pathways",
    description:
      "Pre-op evaluations, laboratory coordination, imaging reviews, and specialist surgical handoffs.",
  },
  {
    to: "/services/telehealth-triage",
    img: "/img/undraw_injured_9757.png",
    alt: "Acute triage and recovery",
    tag: "Acute & Recovery",
    title: "Virtual Triage & Rehab",
    description:
      "Same-day symptom checks, injury recovery milestones, and guided follow-ups without waiting rooms.",
  },
];

export default function Services() {
  const cardRefs = useRef([]);

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean);
    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mb-section">
      <div className="mb-section-header">
        <span className="mb-kicker">Clinical Services</span>
        <h2 className="mb-section-title">Dedicated care pathways, each with its own hub</h2>
        <p className="mb-section-sub">
          Open any track to inspect protocols, imaging showcases, pricing tiers, and direct booking.
        </p>
      </div>

      <div className="mb-services-grid">
        {SERVICES.map((service, index) => (
          <article
            key={service.title}
            className="mb-service-card"
            style={{ transitionDelay: `${index * 80}ms` }}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
          >
            <div className="mb-service-media">
              <img src={service.img} alt={service.alt} />
            </div>
            <div className="mb-service-body">
              <span className="mb-service-pill">{service.tag}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="mt-3">
                <Link
                  to={service.to}
                  className="fw-semibold text-decoration-none"
                  style={{ color: "var(--mb-teal)" }}
                >
                  Open service page →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}