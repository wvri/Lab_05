import { useState } from "react";
import type { User } from "./types";
import UserCard from "./components/UserCard";

const INITIAL_DATA: User[] = [
  { name: "Alice", email: "alice@mail.com", age: 25 },
  { name: "Bob", email: "bob@mail.com", age: 30 },
  { name: "John", email: "john@mail.com", age: 20 },
];

export default function SearchApp() {
  const [users] = useState<User[]>(INITIAL_DATA);
  const [filteredUsers, setFilteredUsers] = useState<User[]>(INITIAL_DATA);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const term = event.target.value;
    setSearchTerm(term);

    const result = users.filter((u) =>
      u.name.toLowerCase().includes(term.toLowerCase())
    );

    setFilteredUsers(result);
  };

  const handleClear = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setSearchTerm("");
    setFilteredUsers(users);
  };

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: 20 }}>
      <h1>Lab 5.2</h1>

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input
          value={searchTerm}
          onChange={handleSearch}
          placeholder="Search user by name..."
        />
        <button onClick={handleClear}>Clear</button>
      </div>

      {filteredUsers.length === 0 ? (
        <p>No results found.</p>
      ) : (
        filteredUsers.map((u) => <UserCard key={u.email} user={u} />)
      )}
    </div>
  );
}