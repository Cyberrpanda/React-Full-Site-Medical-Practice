import { Navigation, Pagination, A11y, Autoplay, EffectFade } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import "./assets/bootstrap-5.3.0-alpha1-dist/css/bootstrap.min.css";
import "./index.css";

const SLIDES = [
  {
    src: "/img/work-like-balance-img3-min-1050x555.jpg",
    alt: "Patient and clinician consultation",
    eyebrow: "Connected Clinical Care",
    title: "A safe passage to calmer, better health.",
    subtitle:
      "Meet licensed physicians online, coordinate lab work, and manage follow-ups from one clear dashboard.",
  },
  {
    src: "/img/pexels-artem-podrez-5726850.jpg",
    alt: "Diagnostic lab specialist",
    eyebrow: "Same-Day Telehealth",
    title: "Diagnostics and specialist referrals without the wait.",
    subtitle:
      "Structured intake, rapid triage, and direct handoffs to specialists whenever in-person care is needed.",
  },
];

export default function Slider() {
  return (
    <Swiper
      className="mb-hero-swiper"
      modules={[Navigation, Pagination, A11y, Autoplay, EffectFade]}
      effect="fade"
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 6500, disableOnInteraction: false }}
      loop
    >
      {SLIDES.map((slide) => (
        <SwiperSlide key={slide.src}>
          <div className="mb-hero-slide">
            <img src={slide.src} alt={slide.alt} className="mb-hero-img" />
            <div className="mb-hero-scrim">
              <div className="mb-hero-content">
                <div className="mb-hero-copy">
                  <span className="mb-hero-eyebrow">{slide.eyebrow}</span>
                  <h1>{slide.title}</h1>
                  <p>{slide.subtitle}</p>
                  <div className="mb-hero-actions">
                    <Link to="/appointment" className="mb-btn-primary">
                      Book Appointment
                    </Link>
                    <a href="#services" className="mb-btn-ghost">
                      Explore Services
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}