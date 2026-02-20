import type { User } from "../types";

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 12, borderRadius: 8, marginBottom: 10 }}>
      <b>{user.name}</b>
      <div>{user.email}</div>
      <div>Age: {user.age}</div>
    </div>
  );
}