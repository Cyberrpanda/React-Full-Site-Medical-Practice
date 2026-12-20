import "./index.css";

const METRICS = [
  { label: "Virtual Triage Queue", value: "< 8 min", note: "Licensed clinicians online now" },
  { label: "Lab & Imaging Turnaround", value: "24 hrs", note: "Encrypted summary delivery" },
  { label: "Follow-Up Adherence", value: "96.4%", note: "Structured 14-day check-ins" },
  { label: "Care Network Uptime", value: "99.98%", note: "Redundant telehealth routing" },
];

const STORIES = [
  {
    img: "/img/testimonial-1.jpg",
    name: "Nadia K.",
    track: "Primary Care & Lab Review",
    quote: "My blood-panel follow-up happened the same afternoon without taking a full day off work.",
  },
  {
    img: "/img/testimonial-2.jpg",
    name: "Rachel S.",
    track: "Restorative Dental Consult",
    quote: "Clear cost breakdown up front and zero guesswork on what each visit included.",
  },
];

export default function Status() {
  return (
    <div className="mb-section">
      <div className="mb-status-band mb-5">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
          <div>
            <span className="mb-kicker text-white-50">Live Operations</span>
            <h2 className="h2 fw-bold text-white mb-1">MediBridge Care Status</h2>
            <p className="mb-0 text-white-50">
              <span className="mb-status-dot" />
              All telehealth rooms, intake queues, and referral desks operating normally.
            </p>
          </div>
        </div>

        <div className="mb-status-grid">
          {METRICS.map((item) => (
            <div key={item.label} className="mb-status-tile">
              <div className="mb-status-metric">{item.value}</div>
              <div className="fw-semibold mt-2">{item.label}</div>
              <div className="small text-white-50 mt-1">{item.note}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="row g-4">
        {STORIES.map((story) => (
          <div key={story.name} className="col-md-6">
            <div className="bg-white border rounded-4 p-4 h-100 d-flex gap-3 align-items-center shadow-sm">
              <img
                src={story.img}
                alt={story.name}
                style={{
                  width: 72,
                  height: 72,
                  objectFit: "cover",
                  borderRadius: "50%",
                  flexShrink: 0,
                }}
              />
              <div>
                <p className="mb-2 fst-italic">“{story.quote}”</p>
                <div className="fw-bold">{story.name}</div>
                <div className="small text-body-secondary">{story.track}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}