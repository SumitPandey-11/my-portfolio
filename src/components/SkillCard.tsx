import { useCallback, useId, useRef, useState } from "react";
import type { IconType } from "react-icons";
import { FaFileExcel, FaJava } from "react-icons/fa";
import {
  SiCss,
  SiDjango,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiHuggingface,
  SiJupyter,
  SiMysql,
  SiNumpy,
  SiOllama,
  SiPandas,
  SiPlotly,
  SiPostgresql,
  SiPython,
  SiSpacy,
  SiSqlite,
  SiStreamlit,
} from "react-icons/si";
import {
  TbApi,
  TbBrain,
  TbChartBar,
  TbChartLine,
  TbDatabase,
  TbMessageCode,
  TbRefresh,
  TbSearch,
  TbTrees,
} from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import type { Skill, SkillIconKey } from "../types";
import SkillTooltip from "./SkillTooltip";

const iconMap: Record<SkillIconKey, IconType> = {
  python: SiPython,
  java: FaJava,
  sql: TbDatabase,
  django: SiDjango,
  fastapi: SiFastapi,
  "rest-api": TbApi,
  html5: SiHtml5,
  css3: SiCss,
  streamlit: SiStreamlit,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  sqlite: SiSqlite,
  pandas: SiPandas,
  numpy: SiNumpy,
  matplotlib: TbChartLine,
  plotly: SiPlotly,
  "power-bi": TbChartBar,
  excel: FaFileExcel,
  llm: SiOllama,
  nlp: TbMessageCode,
  "sentence-transformers": SiHuggingface,
  faiss: TbSearch,
  spacy: SiSpacy,
  nltk: TbBrain,
  "random-forest": TbTrees,
  git: SiGit,
  github: SiGithub,
  vscode: VscVscode,
  jupyter: SiJupyter,
  agile: TbRefresh,
};

interface SkillCardProps {
  skill: Skill;
  index: number;
  isActive: boolean;
  onActivate: (skillName: string) => void;
  onDeactivate: (skillName: string) => void;
  onToggle: (skillName: string) => void;
}

export default function SkillCard({
  skill,
  index,
  isActive,
  onActivate,
  onDeactivate,
  onToggle,
}: SkillCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);
  const tooltipId = useId();
  const Icon = iconMap[skill.icon];

  const getAnchorRect = useCallback(() => {
    return cardRef.current?.getBoundingClientRect() ?? null;
  }, []);

  const captureRectAndActivate = (el: HTMLButtonElement) => {
    setAnchorRect(el.getBoundingClientRect());
    onActivate(skill.name);
  };

  return (
    <>
      <button
        ref={cardRef}
        type="button"
        className={`skill-card animate-fade-in ${isActive ? "skill-card--active" : ""}`}
        data-delay={String(0.05 + (index % 8) * 0.04)}
        aria-describedby={isActive ? tooltipId : undefined}
        aria-expanded={isActive}
        onMouseEnter={(e) => captureRectAndActivate(e.currentTarget)}
        onMouseLeave={() => onDeactivate(skill.name)}
        onFocus={(e) => captureRectAndActivate(e.currentTarget)}
        onBlur={() => onDeactivate(skill.name)}
        onClick={(e) => {
          e.stopPropagation();
          setAnchorRect(e.currentTarget.getBoundingClientRect());
          onToggle(skill.name);
        }}
      >
        <span
          className="skill-icon"
          style={{ color: skill.color }}
          aria-hidden="true"
        >
          <Icon size={32} />
        </span>
        <span className="skill-name">{skill.name}</span>
      </button>

      {isActive && (
        <SkillTooltip
          id={tooltipId}
          text={skill.description}
          anchorRect={anchorRect}
          getAnchorRect={getAnchorRect}
        />
      )}
    </>
  );
}
