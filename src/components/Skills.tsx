import { FaAws } from "react-icons/fa";
import { LuBookOpen, LuCloud } from "react-icons/lu";
import { cloudLearning, skillGroups } from "../data/skills";
import SkillCard from "./SkillCard";

export default function Skills() {
  return (
    <section id="skills-section" className="skills-section">
      <div className="row">
        <div className="skills-layout">
          {/* Left column: heading + short intro */}
          <div className="skills-heading-col">
            <div className="section-heading">
              <h3>MY SKILLS</h3>
              <h2 className="section-title">Technologies &amp; Tools</h2>
            </div>
            <p className="skills-intro">
              Practical technical stack spanning backend APIs, frontend
              interfaces, data analytics workflows, AI/NLP pipelines, and
              foundational cloud learning.
            </p>
          </div>

          {/* Right column: categorized technology cards + AWS learning */}
          <div className="skills-list-col">
            {skillGroups.map((group) => (
              <div key={group.category} className="skill-category">
                <div className="skill-category-header">
                  <h4 className="skill-category-title">{group.category}</h4>
                  <span className="skill-category-count">
                    {group.items.length}
                  </span>
                </div>
                <div className="skill-grid">
                  {group.items.map((skill) => (
                    <SkillCard
                      key={`${group.category}-${skill.name}`}
                      skill={skill}
                    />
                  ))}
                </div>
              </div>
            ))}

            {/* Dedicated Cloud & Learning Section */}
            <div className="skill-category skill-category--learning">
              <div className="skill-category-header">
                <h4 className="skill-category-title">Cloud and Learning</h4>
                <span className="learning-status-badge">
                  <LuBookOpen size={12} aria-hidden="true" />
                  <span>Currently Learning</span>
                </span>
              </div>

              <div className="cloud-learning-card">
                <div className="cloud-learning-top">
                  <span className="cloud-learning-icon" aria-hidden="true">
                    <FaAws size={28} />
                  </span>
                  <div className="cloud-learning-meta">
                    <div className="cloud-learning-title-row">
                      <h5 className="cloud-learning-title">
                        {cloudLearning.provider}
                      </h5>
                      <span className="cloud-learning-pill">
                        {cloudLearning.status}
                      </span>
                    </div>
                    <p className="cloud-learning-note">
                      {cloudLearning.courseNote}
                    </p>
                  </div>
                </div>

                <ul className="cloud-learning-topics">
                  {cloudLearning.topics.map((topic) => (
                    <li key={topic} className="cloud-learning-topic">
                      <LuCloud size={14} aria-hidden="true" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
