import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Login.css";
import { api, setTokens } from "../api";

function Login() {
  const navigate = useNavigate();

  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLogin({
      ...login,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {
    if (!login.email || !login.password) {
      alert("⚠ Please enter Email and Password.");
      return;
    }

    try {
      setTokens(await api("/login/", { method: "POST", body: JSON.stringify(login) }));
      alert("Login successful!");
      navigate("/profile");
    } catch (error) { alert(`Login failed: ${error.message}`); }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <h1>Welcome Back 👋</h1>

        <p>Login to continue to Evora</p>

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={login.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={login.password}
          onChange={handleChange}
        />

        <button onClick={handleLogin}>
          Login
        </button>

        <span>
          Don't have an account?{" "}
          <Link to="/signup">
            <b>Sign Up</b>
          </Link>
        </span>

      </div>
    </div>
  );
}

export default Login;
