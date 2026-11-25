import { useState, useEffect } from "react";
import { blogPosts } from "../data/blog";
import BlogCard from "./BlogCard";
import BlogDetail from "./BlogDetail";

export default function Blog() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const activePost = activeSlug
    ? blogPosts.find((p) => p.slug === activeSlug) ?? null
    : null;

  // Lock body scroll when detail is open
  useEffect(() => {
    if (activePost) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activePost]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveSlug(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="blog-section" className="blog-section">
      <div className="row">
        {/* Section heading */}
        <div className="section-heading text-center">
          <h3>BEYOND CODE</h3>
          <h2 className="section-title">
            Stories, Experiences &amp; Achievements
          </h2>
          <p className="blog-section__subtitle">
            Explore my journey beyond development — events, leadership, learning
            experiences and technical milestones.
          </p>
        </div>

        {/* Blog grid */}
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <BlogCard
              key={post.slug}
              post={post}
              featured={post.featured}
              onReadMore={setActiveSlug}
            />
          ))}
        </div>
      </div>

      {/* Detail modal */}
      {activePost && (
        <BlogDetail post={activePost} onBack={() => setActiveSlug(null)} />
      )}
    </section>
  );
}
