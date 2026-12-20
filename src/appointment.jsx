import { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./footer";
import "./assets/bootstrap-5.3.0-alpha1-dist/css/bootstrap.min.css";
import "./index.css";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  confirmEmail: "",
  password: "",
  confirmPassword: "",
  dateOfBirth: "",
  gender: "",
  specialty: "Primary Care",
  visitDate: "",
  reason: "",
};

export default function Appoint() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const [submittedBooking, setSubmittedBooking] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.email.trim().toLowerCase() !== form.confirmEmail.trim().toLowerCase()) {
      setError("Email address and confirmation email must match.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Password and confirmation password must match.");
      return;
    }

    setSubmittedBooking({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      specialty: form.specialty,
      visitDate: form.visitDate || "Next available slot",
      reference: `MB-${Math.floor(100000 + Math.random() * 900000)}`,
    });
    setForm(INITIAL_FORM);
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar />

      <main className="section-shell flex-grow-1 py-5">
        <div className="text-center mb-4">
          <h1 className="h2 fw-bold mb-2">Patient Registration &amp; Appointment</h1>
          <p className="text-body-secondary mb-0">
            Create your MediBridge care profile and request a consultation in one step.
          </p>
        </div>

        <div className="row g-4 align-items-stretch justify-content-center">
          <div className="col-lg-5 d-flex flex-column justify-content-between bg-white border rounded-4 p-4 shadow-sm">
            <div>
              <img
                src="/img/30408.jpg"
                alt="Patient onboarding illustration"
                className="img-fluid rounded-3 mb-4 w-100"
                style={{ maxHeight: "260px", objectFit: "cover" }}
              />
              <h2 className="h5 fw-semibold">What to expect</h2>
              <ul className="list-unstyled small text-body-secondary d-grid gap-2 mt-3 mb-0">
                <li>• Encrypted patient intake and visit history</li>
                <li>• Direct routing to primary care or specialists</li>
                <li>• Clear follow-up instructions after your session</li>
              </ul>
            </div>
          </div>

          <div className="col-lg-7">
            <form
              onSubmit={handleSubmit}
              className="bg-white border rounded-4 p-4 p-md-5 shadow-sm"
              noValidate
            >
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              {submittedBooking && (
                <div className="alert alert-success" role="status">
                  <strong>Appointment requested</strong> (Ref:{" "}
                  <code>{submittedBooking.reference}</code>) for{" "}
                  <strong>{submittedBooking.fullName}</strong> —{" "}
                  {submittedBooking.specialty} on {submittedBooking.visitDate}.
                </div>
              )}

              <div className="row g-3">
                <div className="col-12">
                  <label htmlFor="fullName" className="form-label fw-semibold">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    className="form-control"
                    placeholder="Jane Doe"
                    value={form.fullName}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label htmlFor="email" className="form-label fw-semibold">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="form-control"
                    placeholder="patient@example.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label htmlFor="confirmEmail" className="form-label fw-semibold">
                    Confirm Email Address
                  </label>
                  <input
                    id="confirmEmail"
                    name="confirmEmail"
                    type="email"
                    required
                    className="form-control"
                    placeholder="patient@example.com"
                    value={form.confirmEmail}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label htmlFor="password" className="form-label fw-semibold">
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    minLength={8}
                    className="form-control"
                    placeholder="At least 8 characters"
                    value={form.password}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label htmlFor="confirmPassword" className="form-label fw-semibold">
                    Confirm Password
                  </label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    required
                    minLength={8}
                    className="form-control"
                    placeholder="Repeat password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label htmlFor="dateOfBirth" className="form-label fw-semibold">
                    Date of Birth
                  </label>
                  <input
                    id="dateOfBirth"
                    name="dateOfBirth"
                    type="date"
                    required
                    className="form-control"
                    value={form.dateOfBirth}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label htmlFor="gender" className="form-label fw-semibold">
                    Gender
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    required
                    className="form-select"
                    value={form.gender}
                    onChange={handleChange}
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="non-binary">Non-binary</option>
                    <option value="prefer-not-to-say">Prefer not to say</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label htmlFor="specialty" className="form-label fw-semibold">
                    Care Track
                  </label>
                  <select
                    id="specialty"
                    name="specialty"
                    className="form-select"
                    value={form.specialty}
                    onChange={handleChange}
                  >
                    <option value="Primary Care">Primary Care</option>
                    <option value="Virtual Triage">Virtual Triage</option>
                    <option value="Specialist Referral">Specialist Referral</option>
                    <option value="Acute & Recovery">Acute &amp; Recovery</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label htmlFor="visitDate" className="form-label fw-semibold">
                    Preferred Visit Date
                  </label>
                  <input
                    id="visitDate"
                    name="visitDate"
                    type="date"
                    className="form-control"
                    value={form.visitDate}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12">
                  <label htmlFor="reason" className="form-label fw-semibold">
                    Reason for Visit (Optional)
                  </label>
                  <textarea
                    id="reason"
                    name="reason"
                    rows={3}
                    className="form-control"
                    placeholder="Briefly describe symptoms, questions, or follow-up needs"
                    value={form.reason}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12 pt-2">
                  <button
                    type="submit"
                    className="btn btn-success px-4 py-2 fw-semibold"
                  >
                    Request Appointment
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </main>

      <section id="footer" aria-label="Footer">
        <Footer />
      </section>
    </div>
  );
}