// REFERENCE ONLY — do not copy for your own submission.
// src/pages.jsx — the five pages of the app.

import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { api } from "./api.js";
import { useAuth } from "./AuthContext.jsx";

export function Home() {
  return (
    <section>
      <h1>Home</h1>
      <p>Click the nav links above to explore the app.</p>
    </section>
  );
}

export function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await signIn(email, password);
      navigate("/settings");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="login-form" onSubmit={onSubmit}>
      <h1>Login</h1>
      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>
        Password
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      <button type="submit">Entrar</button>
      {error && <p className="error" role="alert">{error}</p>}
    </form>
  );
}

const USERS = [
  { id: 1, name: "Ada Lovelace" },
  { id: 2, name: "Alan Turing" },
  { id: 3, name: "Grace Hopper" },
  { id: 4, name: "Edsger Dijkstra" },
  { id: 5, name: "Barbara Liskov" },
];

// The search term lives here, the closest common parent of the input
// and the filtered list (lifted state).
export function UsersList() {
  const [q, setQ] = useState("");
  const filtered = USERS.filter((u) => u.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <section>
      <h1>Users</h1>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter…" />
      <ul className="user-list">
        {filtered.map((u) => (
          <li key={u.id}>
            <Link to={`/users/${u.id}`}>{u.name}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Part 2: load the detail with Axios. The effect depends on [id], so going
// from /users/1 to /users/2 runs it again.
export function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get(`/users/${id}`);
        setUser(response.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) return <p>Loading user {id}…</p>;
  if (error) return <p className="error">Something went wrong: {error.message}</p>;

  return (
    <section>
      <h1>{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <Link to="/users">← Back to users</Link>
    </section>
  );
}

export function Settings() {
  const { isLoggedIn } = useAuth();

  return (
    <section>
      <h1>Settings</h1>
      <p>{isLoggedIn ? "Session active" : "No session"}</p>
    </section>
  );
}
