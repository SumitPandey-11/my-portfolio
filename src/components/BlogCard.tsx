import type { BlogPost } from "../types";

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
  onReadMore: (slug: string) => void;
}

export default function BlogCard({ post, featured, onReadMore }: BlogCardProps) {
  return (
    <article
      className={`blog-card animate-on-scroll ${featured ? "blog-card--featured" : ""}`}
      data-delay="0.1"
    >
      {/* Image */}
      <div className="blog-card__image-wrapper">
        <img
          src={post.image}
          alt={post.imageAlt}
          className="blog-card__image"
          loading="lazy"
          onError={(e) => {
            // graceful fallback if image is missing
            (e.target as HTMLImageElement).style.display = "none";
            (
              e.target as HTMLImageElement
            ).parentElement!.classList.add("blog-card__image-wrapper--fallback");
          }}
        />
        <div className="blog-card__overlay" />
        <span className="blog-card__category">{post.category}</span>
      </div>

      {/* Content */}
      <div className="blog-card__content">
        <h3 className="blog-card__title">{post.title}</h3>
        <p className="blog-card__excerpt">{post.excerpt}</p>

        {/* Stats row (only on featured) */}
        {featured && post.stats && (
          <div className="blog-card__stats">
            {post.stats.map((s) => (
              <div key={s.label} className="blog-card__stat">
                <span className="blog-card__stat-value">{s.value}</span>
                <span className="blog-card__stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        )}

        <button
          className="blog-card__read-more"
          onClick={() => onReadMore(post.slug)}
        >
          Read More →
        </button>
      </div>
    </article>
  );
}
