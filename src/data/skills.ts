import type { SkillGroup } from "../types";

export const skills: SkillGroup[] = [
  {
    id: "frontend",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Material UI",
    ],
  },
  {
    id: "backend",
    technologies: ["Node.js", "Express.js", "REST APIs", "JWT"],
  },
  { id: "database", technologies: ["MongoDB", "Mongoose"] },
  { id: "tools", technologies: ["Git", "GitHub", "Vite"] },
];
