import { experience } from "../data/experience";

export default function Experience() {
  return (
    <section
      id="experience-section"
      className="experience-section"
      style={{ overflow: "hidden", clear: "both" }}
    >
      <div className="row">
        <div className="section-heading text-center">
          <h3>MY JOURNEY</h3>
          <h2 className="section-title">Internship Experience</h2>
        </div>

        <div className="timeline-wrapper animate-on-scroll" data-delay="0.2">
          <div className="timeline-line" />
          {experience.map((item, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-marker" />
              <div className="timeline-content">
                <span className="timeline-date">{item.period}</span>
                <div className="timeline-role">{item.role}</div>
                <div className="timeline-company">{item.company}</div>
                <ul className="timeline-bullets">
                  {item.bullets.map((bullet, bi) => (
                    <li key={bi}>{bullet}</li>
                  ))}
                </ul>
                <div className="timeline-tech-tags">
                  {item.tech.map((t) => (
                    <span key={t} className="timeline-tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
