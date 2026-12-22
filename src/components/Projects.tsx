import { projects } from "../data/projects";
import { track } from "../analytics";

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
                <h4 className="project-title">
                  <button className="project-open" aria-haspopup="dialog" onClick={() => {
                    const dialog = document.getElementById(`project-${i}`);
                    if (dialog instanceof HTMLDialogElement) {
                      dialog.showModal();
                      track("project_view");
                    }
                  }}>{project.title}</button>
                </h4>
                <dialog className="project-details" id={`project-${i}`} aria-label={project.title}>
                  <h4>{project.title} · {project.year}</h4>
                  <p>{project.description}</p>
                  <p>{project.tags.join(" · ")}</p>
                  <form method="dialog"><button>Close</button></form>
                </dialog>
                <p className="project-desc">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-buttons">
                  {project.liveUrl && (
                    <a href={project.liveUrl} className="project-btn" target="_blank"
                      rel="noopener noreferrer" onClick={() => track("project_demo_click")}>
                      Live demo
                    </a>
                  )}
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
