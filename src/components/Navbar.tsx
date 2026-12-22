import { useState, useEffect, useCallback } from "react";
import { site } from "../site";

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero-section");

  const handleScroll = useCallback(() => {
    setSolid(window.scrollY > 50);

    let current = "hero-section";
    for (const { href } of site.nav) {
      const section = document.getElementById(href.slice(1));
      if (section && section.getBoundingClientRect().top <= 94) {
        current = section.id;
      }
    }
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    setActiveSection(atEnd ? "contact-section" : current);
  }, []);

  useEffect(() => {
    function resize() {
      if (window.innerWidth > 960) setMobileOpen(false);
      handleScroll();
    }
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("keydown", dismiss);
    const frame = requestAnimationFrame(handleScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", dismiss);
    };
  }, [handleScroll]);

  const links = site.nav.map(({ label, href }) => (
    <li key={href}>
      <a href={href} onClick={() => setMobileOpen(false)}
        aria-current={href === "#" + activeSection ? "location" : undefined}>
        {label}
      </a>
    </li>
  ));

  return (
    <header className={`site-header ${solid ? "nav-solid" : ""}`}>
      <div className="nav-inner">
        <a href="#hero-section" className="site-logo-text" aria-label="Home" onClick={() => setMobileOpen(false)}>
          <img
            src="/signature.png"
            alt="Sumit Pandey Signature"
            className="signature-logo"
            width="120"
            height="45"
          />
        </a>

        <nav aria-label="Main Navigation">
          <ul className="main-nav">{links}</ul>
        </nav>
        <button type="button" className="mobile-nav-trigger"
          onClick={() => setMobileOpen(open => !open)}
          aria-controls="mobile-links" aria-label="Toggle navigation"
          aria-expanded={mobileOpen}>
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>
      <nav id="mobile-links" className={mobileOpen ? "mobile-nav open" : "mobile-nav"}
        aria-label="Mobile Navigation">
        <ul>{links}</ul>
      </nav>
    </header>
  );
}
