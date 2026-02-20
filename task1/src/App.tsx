import UserCard from "./components/UserCard";
import SkillList from "./components/SkillList";
import type { Skill, User } from "./types";

export default function App() {
  const user: User = {
    name: "Alice",
    email: "alice@example.com",
    age: 25,
  };

  const skills: Skill[] = [
    { id: 1, name: "React", level: "Intermediate" },
    { id: 2, name: "TypeScript", level: "Beginner" },
    { id: 3, name: "CSS", level: "Expert" },
  ];

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: 20 }}>
      <h1>Lab 5.1</h1>

      <UserCard user={user} isActive={true}>
        <p>Bio: Student profile with children slot.</p>
      </UserCard>

      <SkillList skills={skills} />
    </div>
  );
}