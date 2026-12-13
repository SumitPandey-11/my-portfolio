import { FaLinkedinIn } from "react-icons/fa";
import {
  LuAward,
  LuBriefcase,
  LuGraduationCap,
  LuUsers,
} from "react-icons/lu";
import { site } from "../site";

const highlights = [
  {
    icon: LuBriefcase,
    title: "Experience & Internships",
    text: "Software development and Python internships at IBM SkillsBuild and Edunet Foundation, building AI and data-driven applications.",
  },
  {
    icon: LuGraduationCap,
    title: "Education",
    text: "B.Sc. in Information Technology from University of Mumbai (Shankar Narayan College), with a focus on backend, data and AI.",
  },
  {
    icon: LuUsers,
    title: "Leadership",
    text: "Event In-Charge for a 176-participant BGMI tournament at Udaan – Technokraft, coordinating volunteers and operations end to end.",
  },
  {
    icon: LuAward,
    title: "Certifications",
    text: "Data analytics, data science, Gemini for Workspace and Python certifications from Microsoft, CodeWithHarry, Google and Udemy.",
  },
];

export default function LinkedInSection() {
  return (
    <section id="linkedin-section" className="linkedin-section">
      <div className="row">
        <div className="section-heading text-center">
          <h3>CONNECT WITH ME</h3>
          <h2 className="section-title">Let's connect on LinkedIn</h2>
          <p className="linkedin-subtitle">
            My professional journey, milestones and network live on LinkedIn.
            Follow along and let's build something together.
          </p>
        </div>

        <div className="linkedin-grid">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="linkedin-card animate-on-scroll"
                data-delay="0.1"
              >
                <span className="linkedin-card-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <div className="linkedin-card-title">{item.title}</div>
                <p className="linkedin-card-text">{item.text}</p>
              </div>
            );
          })}
        </div>

        <div className="linkedin-cta">
          <div className="linkedin-cta-inner">
            <div>
              <h4>Find me on LinkedIn</h4>
              <p>
                Open for roles, collaborations and conversations in backend,
                data and AI.
              </p>
            </div>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="linkedin-follow-btn"
            >
              <FaLinkedinIn /> Connect on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
