import { useState, useEffect, useCallback } from "react";
import { site } from "../site";

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero-section");

  const handleScroll = useCallback(() => {
    setSolid(window.scrollY > 50);

    // Active link highlighting
    const sections = site.nav.map((item) => item.href.substring(1));
    let current = "";
    for (const section of sections) {
      const el = document.getElementById(section);
      if (el && window.scrollY >= el.offsetTop - 100) {
        current = section;
      }
    }
    if (current) setActiveSection(current);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <header className={`site-header ${solid ? "nav-solid" : ""}`}>
      <div className="nav-inner">
        <a href="#hero-section" className="site-logo-text" aria-label="Home">
          <img
            src="/signature.png"
            alt="Sumit Pandey Signature"
            className="signature-logo"
            width="120"
            height="45"
          />
        </a>

        <nav aria-label="Main Navigation">
          <ul className="main-nav">
            {site.nav.map((item) => {
              const sectionId = item.href.substring(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={activeSection === sectionId ? "active" : ""}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          className="mobile-nav-trigger"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      <nav className={`mobile-nav ${mobileOpen ? "open" : ""}`} aria-label="Mobile Navigation">
        <ul>
          {site.nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setMobileOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}