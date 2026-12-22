import { useImperativeHandle, useRef, useState } from "react";
import {
  LuArrowUpRight,
  LuCheck,
  LuCopy,
  LuExternalLink,
  LuGithub,
  LuLinkedin,
  LuMail,
  LuMapPin,
} from "react-icons/lu";
import { site } from "../site";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof ContactFormData, string>>;

type ActionFeedback = {
  type: "info" | "error";
  text: string;
} | null;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(data: ContactFormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.name.trim()) {
    errors.name = "Please enter your full name.";
  } else if (data.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!data.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = "Please enter a valid email address (e.g. name@example.com).";
  }

  if (!data.subject.trim()) {
    errors.subject = "Please enter a subject for your message.";
  }

  if (!data.message.trim()) {
    errors.message = "Please enter a message.";
  } else if (data.message.trim().length < 5) {
    errors.message = "Message should be at least 5 characters.";
  }

  return errors;
}

function buildEncodedEmailParams(data: ContactFormData) {
  const name = data.name.trim();
  const email = data.email.trim();
  const subject = encodeURIComponent(data.subject.trim());
  const body = encodeURIComponent(
    `Hello Sumit,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${data.message.trim()}\n\nRegards,\n${name}`
  );
  return { subject, body };
}

export default function Contact({ ref }: { ref: React.Ref<{ requestResume(): void }> }) {
  const section = useRef<HTMLElement>(null);
  const [form, setForm] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [feedback, setFeedback] = useState<ActionFeedback>(null);
  const [copied, setCopied] = useState(false);

  useImperativeHandle(ref, () => ({
    requestResume() {
      setForm((prev) => ({
        ...prev,
        subject: "Request for Updated Resume",
        message: "Hi Sumit, I would like to request your latest updated resume for a potential career opportunity. Please share it with me via email.",
      }));
      setErrors({});
      setFeedback(null);
      section.current?.scrollIntoView({ behavior: "smooth" });
    },
  }), []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const field = e.target.name as keyof ContactFormData;
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (feedback) setFeedback(null);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = site.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const runValidation = (): boolean => {
    const nextErrors = validateForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFeedback({
        type: "error",
        text: "Please review the highlighted fields before continuing.",
      });
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!runValidation()) return;

    const { subject, body } = buildEncodedEmailParams(form);
    const mailtoUrl = `mailto:${site.email}?subject=${subject}&body=${body}`;
    window.location.href = mailtoUrl;

    setFeedback({
      type: "info",
      text: "Your default email app has been opened with your message pre-filled. Please review and click Send there to deliver it.",
    });
  };

  const handleOpenGmail = () => {
    if (!runValidation()) return;

    const { subject, body } = buildEncodedEmailParams(form);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      site.email
    )}&su=${subject}&body=${body}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setFeedback({
      type: "info",
      text: "Gmail compose opened in a new tab with your message pre-filled. Click Send in Gmail to deliver it.",
    });
  };

  return (
    <section ref={section} id="contact-section" className="contact-section">
      <div className="row">
        <div className="section-heading text-center contact-header">
          <h3>LET&apos;S CONNECT</h3>
          <h2 className="section-title">Let&apos;s Work Together</h2>
          <p className="section-subtitle">
            Have an opportunity, project idea, or just want to connect? I&apos;d
            love to hear from you. Let&apos;s start a conversation.
          </p>
        </div>

        <div className="contact-layout">
          {/* Left Column: Contact Information */}
          <div className="contact-info-col animate-on-scroll" data-delay="0.1">
            {/* Email Card */}
            <div className="contact-detail-card">
              <div className="contact-detail-top">
                <span className="contact-detail-icon" aria-hidden="true">
                  <LuMail size={20} />
                </span>
                <div className="contact-detail-body">
                  <span className="contact-detail-label">Email</span>
                  <a
                    href={`mailto:${site.email}`}
                    className="contact-detail-value contact-detail-link"
                  >
                    {site.email}
                  </a>
                </div>
              </div>
              <div className="contact-detail-actions">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="contact-chip-btn"
                  aria-live="polite"
                >
                  {copied ? <LuCheck size={14} /> : <LuCopy size={14} />}
                  <span>{copied ? "Copied!" : "Copy Email"}</span>
                </button>
                <a
                  href={`mailto:${site.email}`}
                  className="contact-chip-btn contact-chip-btn--accent"
                >
                  <LuMail size={14} />
                  <span>Email Me</span>
                </a>
              </div>
            </div>

            {/* LinkedIn Card */}
            <div className="contact-detail-card">
              <div className="contact-detail-top">
                <span className="contact-detail-icon" aria-hidden="true">
                  <LuLinkedin size={20} />
                </span>
                <div className="contact-detail-body">
                  <span className="contact-detail-label">LinkedIn</span>
                  <span className="contact-detail-value">
                    linkedin.com/in/sumit-pandey-018137296
                  </span>
                </div>
              </div>
              <div className="contact-detail-actions">
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-chip-btn"
                >
                  <span>Connect on LinkedIn</span>
                  <LuArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* GitHub Card */}
            <div className="contact-detail-card">
              <div className="contact-detail-top">
                <span className="contact-detail-icon" aria-hidden="true">
                  <LuGithub size={20} />
                </span>
                <div className="contact-detail-body">
                  <span className="contact-detail-label">GitHub</span>
                  <span className="contact-detail-value">
                    github.com/Sumitpandey-11
                  </span>
                </div>
              </div>
              <div className="contact-detail-actions">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-chip-btn"
                >
                  <span>View GitHub</span>
                  <LuArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="contact-detail-card">
              <div className="contact-detail-top">
                <span className="contact-detail-icon" aria-hidden="true">
                  <LuMapPin size={20} />
                </span>
                <div className="contact-detail-body">
                  <span className="contact-detail-label">Location</span>
                  <span className="contact-detail-value">
                    Maharashtra, India
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div
            className="contact-form-wrapper animate-on-scroll"
            data-delay="0.2"
          >
            <h3 className="form-title">Send a Direct Message</h3>
            <p className="form-subtitle">
              Fill out the details below and review your message in your email
              client before sending.
            </p>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form-row">
                <div className="form-group">
                  <label htmlFor="contact-name">
                    Full Name <span className="required-mark">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "error-name" : undefined}
                    className={errors.name ? "input-invalid" : undefined}
                    required
                  />
                  {errors.name && (
                    <span id="error-name" className="field-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">
                    Email Address <span className="required-mark">*</span>
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "error-email" : undefined}
                    className={errors.email ? "input-invalid" : undefined}
                    required
                  />
                  {errors.email && (
                    <span id="error-email" className="field-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">
                  Subject <span className="required-mark">*</span>
                </label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  placeholder="Role inquiry, collaboration, or project idea"
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "error-subject" : undefined}
                  className={errors.subject ? "input-invalid" : undefined}
                  required
                />
                {errors.subject && (
                  <span id="error-subject" className="field-error" role="alert">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">
                  Message <span className="required-mark">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message here..."
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "error-message" : undefined}
                  className={errors.message ? "input-invalid" : undefined}
                  required
                />
                {errors.message && (
                  <span id="error-message" className="field-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              <div className="contact-form-actions">
                <button type="submit" className="contact-submit-btn">
                  <span>Send Message</span>
                  <LuArrowUpRight size={18} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleOpenGmail}
                  className="contact-gmail-btn"
                >
                  <LuExternalLink size={15} aria-hidden="true" />
                  <span>Open in Gmail</span>
                </button>
              </div>

              <p className="contact-helper-note">
                Clicking <strong>Send Message</strong> opens your default email
                application with your message pre-filled. Prefer Gmail?{" "}
                <button
                  type="button"
                  onClick={handleOpenGmail}
                  className="contact-inline-link"
                >
                  Open Gmail
                </button>
                .
              </p>
            </form>

            {feedback && (
              <div
                className={`form-status ${feedback.type}`}
                role="status"
                aria-live="polite"
              >
                {feedback.text}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
