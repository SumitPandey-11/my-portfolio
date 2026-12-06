import type { Certification, Education } from "../types";

export const education: Education[] = [
  {
    qualification: "Graduation",
    title: "B.Sc. Information Technology",
    subtitle: "Bachelor of Science in Information Technology (B.Sc. IT)",
    university: "University of Mumbai",
    institution: "Shankar Narayan College",
    status: "Graduated",
    metrics: [{ label: "CGPI", value: "7.67" }],
  },
  {
    qualification: "HSC • 12th",
    title: "Higher Secondary Certificate (12th)",
    metrics: [
      { label: "Overall", value: "62.50%" },
      { label: "Mathematics", value: "83/100" },
    ],
  },
  {
    qualification: "SSC • 10th",
    title: "Secondary School Certificate (10th)",
    metrics: [
      { label: "Overall", value: "79%" },
      { label: "Mathematics", value: "82/100" },
    ],
  },
];

export const certifications: Certification[] = [
  {
    title: "Basics of Data Analytics",
    issuer: "Physics Wallah & Microsoft",
    date: "Apr 2026",
  },
  {
    title: "The Ultimate Job Ready Data Science Course",
    issuer: "CodeWithHarry",
    date: "Nov 2025",
  },
  {
    title: "Gemini for Google Workspace",
    issuer: "Google Cloud & Simplilearn",
    date: "Apr 2025",
  },
  {
    title: "Python Crash Course",
    issuer: "Udemy",
    date: "Aug 2024",
  },
];
