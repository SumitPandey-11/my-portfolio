import { skillGroups } from "../data/skills";

export default function Skills() {
  return (
    <section
      id="skills-section"
      className="skills-section"
      style={{ overflow: "hidden", clear: "both" }}
    >
      <div className="row">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {/* Left column: heading */}
          <div style={{ flex: "0 0 33.33%", minWidth: "280px", padding: "20px" }}>
            <div className="section-heading">
              <h3>MY SKILLS</h3>
              <h2 className="section-title">Technologies and tools I use</h2>
            </div>
          </div>

          {/* Right column: skill grid */}
          <div style={{ flex: 1, minWidth: "300px", padding: "20px" }}>
            <div className="skill-grid">
              {skillGroups.flatMap((group) =>
                group.items.map((skill, si) => (
                  <div
                    key={skill.name}
                    className="skill-card animate-fade-in"
                    data-delay={String(0.1 + si * 0.05)}
                  >
                    <div className="skill-icon">{skill.icon}</div>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
