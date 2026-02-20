import type { User } from "../types";

interface UserCardProps {
  user: User;
  isActive?: boolean;
  children?: React.ReactNode; 
}

export default function UserCard({ user, isActive = true, children }: UserCardProps) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 16, borderRadius: 8, opacity: isActive ? 1 : 0.5 }}>
      <h2 style={{ marginTop: 0 }}>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Age: {user.age}</p>

      {children}
    </div>
  );
}