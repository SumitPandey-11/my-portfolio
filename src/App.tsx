import { useEffect, useRef } from "react";
import Preloader from "./components/Preloader";
import PageBorder from "./components/PageBorder";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { track } from "./analytics";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import EducationSection from "./components/Education";
import Blog from "./components/Blog";
import LinkedInSection from "./components/LinkedInSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollUpButton from "./components/ScrollUpButton";

export default function App() {
  const contact = useRef<{ requestResume(): void }>(null);

  useEffect(() => {
    // Intersection observer for scroll animations (replaces WOW.js)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute("data-delay");
            if (delay) {
              setTimeout(() => {
                entry.target.classList.add("animated");
              }, parseFloat(delay) * 1000);
            } else {
              entry.target.classList.add("animated");
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    document
      .querySelectorAll(".animate-on-scroll, .animate-fade-in")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Preloader />
      <PageBorder />
      <div className="page-wrapper">
        <header id="hero-section">
          <Navbar />
          <Hero onRequestResume={() => {
            track("resume_request");
            contact.current?.requestResume();
          }} />
        </header>
        <main>
          <About />
          <Projects />
          <Skills />
          <Experience />
          <EducationSection />
          <Blog />
          <LinkedInSection />
          <Contact ref={contact} />
        </main>
        <Footer />
      </div>
      <ScrollUpButton />
    </>
  );
}
