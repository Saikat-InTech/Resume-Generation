
import { useState } from "react";
import { useAuth } from "../hooks/useAuth.js";
import { useNavigate } from "react-router";

function register() {
  const navigate = useNavigate();

  const { loading, handleRegister } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await handleRegister(name, email, password);

    navigate("/");
  };

  if (loading) {
    return (
      <main>
        <h1>Loading.....</h1>
      </main>
    );
  }

  return (
    <main className="auth-page">
      <form onSubmit={handleSubmit}>
        <h1>Register</h1>

        <div className="username-input">
          <label htmlFor="username">Username</label>
          <input
            onChange={(e) => setName(e.target.value)}
            type="text"
            id="username"
            placeholder="Enter username"
            required
          />
        </div>

        <div className="email-input">
          <label htmlFor="email">Email</label>
          <input
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            id="email"
            placeholder="Enter email"
            required
          />
        </div>

        <div className="password-input">
          <label htmlFor="password">Password</label>
          <input
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            id="password"
            placeholder="Enter password"
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          Register
        </button>
      </form>
    </main>
  );
}

export default register;
