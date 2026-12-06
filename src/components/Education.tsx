import { LuAward, LuGraduationCap } from "react-icons/lu";
import { certifications, education } from "../data/education";

export default function EducationSection() {
  return (
    <section id="education-section" className="education-section">
      <div className="row">
        <div className="section-heading text-center">
          <h3>EDUCATION</h3>
          <h2 className="section-title">Academic Background</h2>
        </div>

        <div className="education-grid">
          {education.map((edu, i) => (
            <article
              key={edu.title}
              className="education-card animate-on-scroll"
              data-delay={String(0.1 + i * 0.12)}
            >
              <div className="education-card-top">
                <span className="education-badge">{edu.qualification}</span>
                {edu.status && (
                  <span className="education-status-pill">{edu.status}</span>
                )}
              </div>

              <div className="education-icon-wrap" aria-hidden="true">
                <LuGraduationCap size={22} />
              </div>

              <h3 className="education-degree">{edu.title}</h3>

              {edu.subtitle && (
                <p className="education-subtitle">{edu.subtitle}</p>
              )}

              {edu.university && (
                <p className="education-university">{edu.university}</p>
              )}

              {edu.institution && (
                <p className="education-institution">{edu.institution}</p>
              )}

              <div className="education-metrics">
                {edu.metrics.map((metric) => (
                  <div key={metric.label} className="education-metric-item">
                    <span className="education-metric-label">
                      {metric.label}
                    </span>
                    <span className="education-metric-value">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Certifications */}
        <div
          className="section-heading text-center"
          style={{ paddingTop: "64px" }}
        >
          <h3>CERTIFICATIONS</h3>
          <h2 className="section-title">Professional Development</h2>
        </div>

        <div className="certifications-grid">
          {certifications.map((cert, i) => (
            <div
              key={cert.title}
              className="cert-card animate-on-scroll"
              data-delay={String(0.1 + i * 0.08)}
            >
              <span className="cert-icon" aria-hidden="true">
                <LuAward size={22} />
              </span>
              <div>
                <div className="cert-title">{cert.title}</div>
                <div className="cert-issuer">{cert.issuer}</div>
                <div className="cert-date">{cert.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
