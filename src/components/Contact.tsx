import { useState } from "react";
import { site } from "../site";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Opens the user's mail client with pre-filled data
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <section id="contact-section" className="contact-section">
      <div className="row">
        <div className="section-heading text-center">
          <h3>REACH OUT</h3>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle" style={{ padding: 0 }}>
            Have a project in mind or just want to say hello? Send me a message.
          </p>
        </div>

        <div className="contact-container">
          <div className="contact-form-wrapper animate-on-scroll" data-delay="0.2">
            <h3 className="form-title">Have Something To Write?</h3>
            <h4 className="form-subtitle">Contact Me</h4>

            <form className="contact-form" onSubmit={onSubmit}>
              <div className="form-group">
                <label htmlFor="contact-name">Name:</label>
                <input
                  type="text"
                  id="contact-name"
                  placeholder="Your Name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">Email:</label>
                <input
                  type="email"
                  id="contact-email"
                  placeholder="Your Email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-message">Message:</label>
                <textarea
                  id="contact-message"
                  placeholder="Your Message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                />
              </div>
              <button type="submit" className="contact-submit-btn">
                <span>{status === "sent" ? "Opening your mail client..." : "Submit"}</span>
                <span>✈</span>
              </button>
            </form>

            {status === "sent" && (
              <div className="form-status success">
                Thank you! Your mail client has been opened.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
