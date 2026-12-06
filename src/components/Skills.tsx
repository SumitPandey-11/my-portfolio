import { useEffect, useState } from "react";
import { skillGroups } from "../data/skills";
import SkillCard from "./SkillCard";

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  useEffect(() => {
    if (!activeSkill) return;

    const handleDismiss = () => setActiveSkill(null);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveSkill(null);
    };

    window.addEventListener("click", handleDismiss);
    window.addEventListener("scroll", handleDismiss, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("click", handleDismiss);
      window.removeEventListener("scroll", handleDismiss);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeSkill]);

  const handleActivate = (skillName: string) => setActiveSkill(skillName);
  const handleDeactivate = (skillName: string) => {
    setActiveSkill((current) => (current === skillName ? null : current));
  };
  const handleToggle = (skillName: string) => {
    setActiveSkill((current) => (current === skillName ? null : skillName));
  };

  return (
    <section id="skills-section" className="skills-section">
      <div className="row">
        <div className="skills-layout">
          {/* Left column: heading */}
          <div className="skills-heading-col">
            <div className="section-heading">
              <h3>MY SKILLS</h3>
              <h2 className="section-title">Technologies and tools I use</h2>
            </div>
          </div>

          {/* Right column: categorized skill grid */}
          <div className="skills-list-col">
            {skillGroups.map((group) => (
              <div key={group.category} className="skill-category">
                <h4 className="skill-category-title">{group.category}</h4>
                <div className="skill-grid">
                  {group.items.map((skill, itemIndex) => (
                    <SkillCard
                      key={skill.name}
                      skill={skill}
                      index={itemIndex}
                      isActive={activeSkill === skill.name}
                      onActivate={handleActivate}
                      onDeactivate={handleDeactivate}
                      onToggle={handleToggle}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
