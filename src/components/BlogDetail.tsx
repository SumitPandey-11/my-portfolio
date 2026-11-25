import type { BlogPost } from "../types";

interface BlogDetailProps {
  post: BlogPost;
  onBack: () => void;
}

export default function BlogDetail({ post, onBack }: BlogDetailProps) {
  return (
    <div className="blog-detail-backdrop" onClick={onBack}>
      <div
        className="blog-detail"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={post.title}
      >
        {/* Header */}
        <button
          className="blog-detail__close"
          onClick={onBack}
          aria-label="Close"
        >
          ✕
        </button>

        {/* Cover image */}
        <div className="blog-detail__cover">
          <img
            src={post.image}
            alt={post.imageAlt}
            className="blog-detail__cover-img"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
              (
                e.target as HTMLImageElement
              ).parentElement!.classList.add("blog-detail__cover--fallback");
            }}
          />
          <div className="blog-detail__cover-overlay" />
          <div className="blog-detail__cover-text">
            <span className="blog-detail__category">{post.category}</span>
            <h2 className="blog-detail__title">{post.title}</h2>
          </div>
        </div>

        {/* Body */}
        <div className="blog-detail__body">
          {/* Event info */}
          {(post.role || post.organization) && (
            <div className="blog-detail__info-row">
              {post.role && (
                <div className="blog-detail__info-item">
                  <span className="blog-detail__info-label">Role</span>
                  <span className="blog-detail__info-value">{post.role}</span>
                </div>
              )}
              {post.organization && (
                <div className="blog-detail__info-item">
                  <span className="blog-detail__info-label">Organization</span>
                  <span className="blog-detail__info-value">
                    {post.organization}
                  </span>
                </div>
              )}
              {post.date && (
                <div className="blog-detail__info-item">
                  <span className="blog-detail__info-label">Year</span>
                  <span className="blog-detail__info-value">{post.date}</span>
                </div>
              )}
            </div>
          )}

          {/* Stats */}
          {post.stats && post.stats.length > 0 && (
            <div className="blog-detail__stats">
              {post.stats.map((s) => (
                <div key={s.label} className="blog-detail__stat">
                  <span className="blog-detail__stat-value">{s.value}</span>
                  <span className="blog-detail__stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          )}

          {/* Full story */}
          <div className="blog-detail__section">
            <h3>The Story</h3>
            <p>{post.description}</p>
          </div>

          {/* Responsibilities */}
          {post.responsibilities && post.responsibilities.length > 0 && (
            <div className="blog-detail__section">
              <h3>Key Responsibilities</h3>
              <ul className="blog-detail__list">
                {post.responsibilities.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Skills */}
          {post.skills && post.skills.length > 0 && (
            <div className="blog-detail__section">
              <h3>Skills Demonstrated</h3>
              <div className="blog-detail__skills">
                {post.skills.map((sk) => (
                  <span key={sk} className="blog-detail__skill-tag">
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Back button */}
          <button className="blog-detail__back-btn" onClick={onBack}>
            ← Back to Blog
          </button>
        </div>
      </div>
    </div>
  );
}
