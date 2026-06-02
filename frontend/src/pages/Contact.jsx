import { useState } from "react";
import "./Contact.css";
import { EnvelopeIcon, MapPinIcon, ClockIcon } from "../components/SvgIcons";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API request
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  return (
    <main className="contact-page">
      <header className="contact-header">
        <span className="eyebrow">Get in Touch</span>
        <h1>Contact <em>Veltrix</em></h1>
        <p className="sub">
          Have queries about custom formulations, laboratory reports, or merchant partnership settings? Reach out to our specialist team.
        </p>
      </header>

      <div className="contact-content-grid">
        
        {/* Left Side: Contact Information Cards */}
        <section className="contact-info-panel">
          <div className="info-card">
            <span className="info-icon" style={{ display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)" }}>
              <EnvelopeIcon size={24} />
            </span>
            <div className="info-text">
              <h3>Direct Correspondence</h3>
              <p>support@veltrixplatform.com</p>
              <p>partners@veltrixplatform.com</p>
            </div>
          </div>

          <div className="info-card">
            <span className="info-icon" style={{ display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)" }}>
              <MapPinIcon size={24} />
            </span>
            <div className="info-text">
              <h3>Enterprise Headquarters</h3>
              <p>Veltrix Core Laboratory Complex</p>
              <p>128 Champagne Blvd, Suite A</p>
              <p>Beverly Hills, CA 90210, US</p>
            </div>
          </div>

          <div className="info-card">
            <span className="info-icon" style={{ display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)" }}>
              <ClockIcon size={24} />
            </span>
            <div className="info-text">
              <h3>Operating Schedule</h3>
              <p>Monday – Friday: 9:00 AM – 6:00 PM PST</p>
              <p>Saturday – Sunday: Emergency QC coverage only</p>
            </div>
          </div>
        </section>

        {/* Right Side: Message Submission Form */}
        <section className="contact-form-panel">
          {submitted && (
            <div className="contact-success-alert">
              <span>✓</span> Message successfully transmitted. Our QC specialists will review and follow up within 24 business hours.
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row split">
              <div className="form-group">
                <label htmlFor="c_name">Name</label>
                <input
                  type="text"
                  id="c_name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Name"
                  required
                  disabled={loading}
                />
              </div>
              <div className="form-group">
                <label htmlFor="c_email">Email</label>
                <input
                  type="email"
                  id="c_email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="c_subject">Subject</label>
              <input
                type="text"
                id="c_subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Topic of Inquiry"
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="c_message">Message</label>
              <textarea
                id="c_message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Write your detailed query here..."
                rows="6"
                required
                disabled={loading}
              ></textarea>
            </div>

            <button type="submit" className="contact-submit-btn" disabled={loading}>
              {loading ? "Transmitting..." : "Send Message"}
            </button>
          </form>
        </section>

      </div>
    </main>
  );
}
