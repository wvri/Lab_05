import type { Skill, SkillLevel } from "../types";

interface SkillListProps {
  skills: Skill[];
}

function levelBadge(level: SkillLevel) {
  // условный рендер по union type
  if (level === "Beginner") return "BEGINNER";
  if (level === "Intermediate") return "INTERMEDIATE";
  return "EXPERT";
}

export default function SkillList({ skills }: SkillListProps) {
  return (
    <div style={{ marginTop: 16 }}>
      <h3>Skills</h3>

      <ul>
        {skills.map((skill) => (
          <li key={skill.id}>
            {skill.name} — {levelBadge(skill.level)}
          </li>
        ))}
      </ul>
    </div>
  );
}