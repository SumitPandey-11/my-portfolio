import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects-section" style={{ overflow: "hidden", clear: "both" }}>
      <div className="row" style={{ paddingLeft: "20px", paddingRight: "20px" }}>
        <div className="section-heading text-center">
          <h3>MY PROJECTS</h3>
          <h2 className="section-title">
            Showcasing my journey of innovation and creativity
          </h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="project-card animate-on-scroll"
              data-delay={String(0.1 + i * 0.15)}
            >
              <div className="project-image">
                <span className="project-year-chip">{project.year}</span>
                <div className="project-cover-text">
                  <span className="project-image-placeholder">
                    {project.tags[0]?.charAt(0) || "📁"}
                  </span>
                  <span className="project-main-tech">{project.tags[0]}</span>
                </div>
              </div>
              <div className="project-content">
                <h4 className="project-title">{project.title}</h4>
                <p className="project-desc">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-buttons">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn project-btn-github"
                    >
                      ⌨ View on GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
