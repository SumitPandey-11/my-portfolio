import { useState, useEffect, useCallback } from "react";
import { site } from "../site";

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setSolid(window.scrollY > 300);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <div className={`site-header ${solid ? "nav-solid" : ""}`}>
      <div className="nav-inner">
        <a href="#hero-section" className="site-logo-text">
          <img
            src="/signature.png"
            alt="Sumit"
            className="signature-logo"
          />
        </a>

        <ul className="main-nav">
          {site.nav.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>

        <button
          className="mobile-nav-trigger"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      <div className={`mobile-nav ${mobileOpen ? "open" : ""}`}>
        <ul>
          {site.nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setMobileOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}