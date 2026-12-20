import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import "./index.css";

const NAV_ITEMS = [
  { label: "Home", sectionId: "top" },
  { label: "Services", sectionId: "services" },
  { label: "Specialists", sectionId: "speciality" },
  { label: "Status", sectionId: "status" },
  { label: "Contact", sectionId: "footer" },
];

export default function Navbar() {
  const [navIsOpen, setNavIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = navIsOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [navIsOpen]);

  const handleSectionNav = (e, sectionId) => {
    e.preventDefault();
    setNavIsOpen(false);

    if (sectionId === "top") {
      if (location.pathname !== "/" && location.pathname !== "/home") {
        navigate("/home");
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const scrollToTarget = () => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    if (location.pathname !== "/" && location.pathname !== "/home") {
      navigate("/home");
      setTimeout(scrollToTarget, 120);
    } else {
      scrollToTarget();
    }
  };

  return (
    <header className={`mb-header ${scrolled ? "scrolled" : ""}`}>
      <div className="mb-header-inner">
        <Link
          to="/home"
          className="mb-brand"
          onClick={() => setNavIsOpen(false)}
          aria-label="MediBridge Home"
        >
          <span className="mb-logo-frame">
            <img
              className="mb-logo"
              src="/img/Gemini_Generated_Image__1_-removebg-preview.png"
              alt="MediBridge logo"
            />
          </span>
          <span className="mb-brand-text">
            <span className="mb-brand-name">MediBridge</span>
            <span className="mb-brand-tag">Telehealth Care</span>
          </span>
        </Link>

        <div
          className={`mb-backdrop ${navIsOpen ? "open" : ""}`}
          onClick={() => setNavIsOpen(false)}
          aria-hidden="true"
        />

        <nav
          aria-label="Primary navigation"
          className={`mb-nav ${navIsOpen ? "open" : ""}`}
        >
          <ul className="mb-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.sectionId}>
                <a
                  href={`#${item.sectionId}`}
                  className="mb-nav-link"
                  onClick={(e) => handleSectionNav(e, item.sectionId)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Link
            to="/appointment"
            className="mb-nav-cta"
            onClick={() => setNavIsOpen(false)}
          >
            Book Appointment
          </Link>
        </nav>

        <button
          type="button"
          className="mb-hamburger"
          aria-expanded={navIsOpen}
          aria-label={navIsOpen ? "Close menu" : "Open menu"}
          onClick={() => setNavIsOpen((prev) => !prev)}
        >
          {navIsOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
}