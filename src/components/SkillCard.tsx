import type { CSSProperties } from "react";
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
  SiReact,
  SiSpacy,
  SiTypescript,
} from "react-icons/si";
import {
  TbApi,
  TbArrowsShuffle,
  TbBolt,
  TbBrain,
  TbChartBar,
  TbChartHistogram,
  TbChartLine,
  TbFileTypePdf,
  TbFilter,
  TbMathFunction,
  TbRobot,
  TbSearch,
  TbSparkles,
  TbVector,
} from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import type { Skill, SkillIconKey } from "../types";

const iconMap: Record<SkillIconKey, IconType> = {
  python: SiPython,
  java: FaJava,
  typescript: SiTypescript,
  django: SiDjango,
  fastapi: SiFastapi,
  "rest-apis": TbApi,
  html5: SiHtml5,
  css3: SiCss,
  react: SiReact,
  excel: FaFileExcel,
  "power-bi": TbChartBar,
  "power-query": TbFilter,
  dax: TbMathFunction,
  pandas: SiPandas,
  numpy: SiNumpy,
  matplotlib: TbChartLine,
  plotly: SiPlotly,
  "data-cleaning": TbSparkles,
  "data-visualization": TbChartHistogram,
  "data-wrangling": TbArrowsShuffle,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  groq: TbBolt,
  ollama: SiOllama,
  "sentence-transformers": SiHuggingface,
  faiss: TbVector,
  spacy: SiSpacy,
  nltk: TbBrain,
  pymupdf: TbFileTypePdf,
  "llm-integration": TbRobot,
  "semantic-search": TbSearch,
  git: SiGit,
  github: SiGithub,
  vscode: VscVscode,
  jupyter: SiJupyter,
};

interface SkillCardProps {
  skill: Skill;
}

export default function SkillCard({ skill }: SkillCardProps) {
  const Icon = iconMap[skill.icon];

  return (
    <div className="skill-card" title={`${skill.name} — ${skill.category}`}>
      <span
        className="skill-icon"
        style={{ "--brand-color": skill.color } as CSSProperties}
        aria-hidden="true"
      >
        <Icon size={30} />
      </span>
      <span className="skill-name">{skill.name}</span>
    </div>
  );
}
