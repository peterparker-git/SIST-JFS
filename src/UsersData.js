import { useEffect, useState } from "react";

export default function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);

  // Fetch users only once
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setFiltered(data);
      });
  }, []);

  // Filter users live when search changes
  useEffect(() => {
    const result = users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(result);
  }, [search, users]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>🔍 Search Users</h1>

      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
          marginBottom: "20px",
          borderRadius: "6px",
          border: "1px solid gray"
        }}
      />

      {filtered.length === 0 ? (
        <p>No users found.</p>
      ) : (
        filtered.map((user) => (
          <div key={user.id} style={{ marginBottom: "10px" }}>
            <strong>{user.name}</strong> — {user.email}
          </div>
        ))
      )}
    </div>
  );
}
