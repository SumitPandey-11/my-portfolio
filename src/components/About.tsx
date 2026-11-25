import { about } from "../data/about";
import { site } from "../site";

export default function About() {
  return (
    <section id="about-section" className="about-section">
      <div className="about-intro animate-on-scroll" data-delay="0.1">
        <h3
          className="about-tagline"
          dangerouslySetInnerHTML={{ __html: about.tagline }}
        />
        <p className="about-description">{about.description}</p>
      </div>

      <div className="about-card animate-on-scroll" data-delay="0.3">
        <h4 className="about-card-heading">{about.cardHeading}</h4>
        <p className="about-card-text">{about.cardText}</p>
        <div className="about-card-buttons">
          <a href={`mailto:${site.email}`} className="about-btn about-btn-primary">
            ✉ Email Me
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="about-btn about-btn-secondary"
          >
            ⌨ View My GitHub
          </a>
          <a href={site.resume} className="about-btn about-btn-secondary">
            ⬇ Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
