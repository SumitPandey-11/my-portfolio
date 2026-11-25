import { education, certifications } from "../data/education";

export default function EducationSection() {
  return (
    <section
      id="education-section"
      style={{ overflow: "hidden", clear: "both" }}
    >
      <div className="row">
        <div className="section-heading text-center">
          <h3>EDUCATION</h3>
          <h2 className="section-title">Academic Background</h2>
        </div>

        <div className="education-grid">
          {education.map((edu, i) => (
            <div
              key={i}
              className="education-card animate-on-scroll"
              data-delay={String(0.2 + i * 0.15)}
            >
              <span className="education-year">{edu.year}</span>
              <div className="education-degree">{edu.degree}</div>
              <div className="education-institution">{edu.institution}</div>
              <div className="education-score">{edu.score}</div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div
          className="section-heading text-center"
          style={{ paddingTop: "60px" }}
        >
          <h3>CERTIFICATIONS</h3>
          <h2 className="section-title">Professional Development</h2>
        </div>

        <div className="certifications-grid">
          {certifications.map((cert, i) => (
            <div
              key={i}
              className="cert-card animate-on-scroll"
              data-delay={String(0.1 + i * 0.1)}
            >
              <span className="cert-icon">🏆</span>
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

