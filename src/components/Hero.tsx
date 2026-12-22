import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { LuDownload, LuMail } from "react-icons/lu";
import { hero } from "../data/hero";
import { site } from "../site";

export default function Hero({ onRequestResume }: { onRequestResume: () => void }) {
  const [displayText, setDisplayText] = useState("");
  const [stringIndex, setStringIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const currentString = hero.typedStrings[stringIndex];

    if (!isDeleting && charIndex <= currentString.length) {
      timeoutRef.current = setTimeout(() => {
        setDisplayText(currentString.slice(0, charIndex));
        setCharIndex((c) => c + 1);
      }, 50);
    } else if (!isDeleting && charIndex > currentString.length) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex > 0) {
      timeoutRef.current = setTimeout(() => {
        setCharIndex((c) => c - 1);
        setDisplayText(currentString.slice(0, charIndex - 1));
      }, 30);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setStringIndex((i) => (i + 1) % hero.typedStrings.length);
    }

    return () => clearTimeout(timeoutRef.current);
  }, [charIndex, isDeleting, stringIndex]);

  return (
    <div className="hero-section">
      <div className="hero-container">
        {/* Left Side: Text */}
        <div className="hero-text">
          <div className="hero-line"></div>

          <p className="hero-kicker">
            <span className="status-dot" />
            Open to opportunities
          </p>

          <h1 className="hero-title">{hero.greeting}</h1>

          <h1 className="hero-typed">
            {displayText}
            <span className="typed-cursor">|</span>
          </h1>

          <div className="hero-cta-row">
            <a href="#projects-section" className="hero-btn hero-btn-primary">
              View Projects →
            </a>
            <div className="hero-resume-actions">
              <a href={site.resume} download className="hero-btn hero-btn-primary">
                <LuDownload aria-hidden="true" /> Download Resume
              </a>
              <button type="button" onClick={onRequestResume} className="hero-btn hero-btn-ghost">
                <LuMail aria-hidden="true" /> Update Resume
              </button>
            </div>
          </div>

          <div className="hero-socials">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <FaGithub />
            </a>
            <a href={`mailto:${site.email}`} aria-label="Email" title="Email">
              <LuMail />
            </a>
          </div>
        </div>

        {/* Right Side: Image */}
        <div className="hero-image-wrapper">
          <img
            src={hero.image || "/Sumit_Pandey.png"}
            alt="Sumit Pandey"
            className="hero-image"
          />
        </div>
      </div>
    </div>
  );
}
