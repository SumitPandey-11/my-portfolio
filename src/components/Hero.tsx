import { useEffect, useRef, useState } from "react";
import { hero } from "../data/hero";

export default function Hero() {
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
        {/* Left: Text */}
        <div className="hero-text">
          <div className="section-heading">
            <h1 className="hero-title">{hero.greeting}</h1>
            <h1 className="hero-typed">
              {displayText}
              <span className="typed-cursor">|</span>
            </h1>
          </div>
        </div>

        {/* Right: Image */}
        <div className="hero-image-wrapper">
          <img
            src={hero.image}
            alt="Sumit Pandey"
            className="hero-image"
          />
        </div>
      </div>

      {/* Tagline below */}
      <div className="hero-tagline-section">
        <h3
          className="about-tagline animate-on-scroll"
          dangerouslySetInnerHTML={{ __html: hero.tagline }}
        />
        <p className="about-description">{hero.taglineSub}</p>
      </div>
    </div>
  );
}
