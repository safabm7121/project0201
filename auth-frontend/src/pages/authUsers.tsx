import { useEffect, useState } from "react";
import { getAuthUsers, login } from "../lib/api";

export default function AuthUsers() {
  const [users, setUsers] = useState<any[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getAuthUsers()
      .then(setUsers)
      .catch(() => setError("Failed to load users"));
  }, []);

  return (
    <div className="container mt-4">
      <h3>Auth Users</h3>
      {error && <div className="text-danger">{error}</div>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Roles</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{Array.isArray(u.roles) ? u.roles.join(", ") : u.roles}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
