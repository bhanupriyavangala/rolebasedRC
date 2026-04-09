import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/login.module.css";

const API_BASE = "http://localhost:8081";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      if (response.ok) {
        // Store user data
        const userData = {
          id: data.user_id,
          role: data.role,
          email: email
        };
        localStorage.setItem("user", JSON.stringify(userData));

        // Navigate based on role
        if (data.role === "admin") {
          navigate("/admin");
        } else if (data.role === "consumer") {
          navigate("/consumer");
        } else {
          setError("Unknown user role");
        }
      } else {
        setError(data.error || "Login failed");
      }
    } catch (err) {
      console.error(err);
      setError("Network error. Is the backend running?");
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h2>Login</h2>
        <form className={styles.form} onSubmit={handleLogin}>
          <input
            className={styles.input}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className={styles.input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className={styles.button} type="submit">
            Login
          </button>
        </form>
        {error && <p className={styles.error}>{error}</p>}
      </div>
    </div>
  );
}
