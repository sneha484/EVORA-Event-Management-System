import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Signup.css";
import { api } from "../api";

function Signup() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async () => {
    if (
      !user.name ||
      !user.email ||
      !user.password ||
      !user.confirmPassword
    ) {
      alert("⚠ Please fill all fields.");
      return;
    }

    if (user.password !== user.confirmPassword) {
      alert("❌ Passwords do not match.");
      return;
    }

    try {
      await api("/signup/", { method: "POST", body: JSON.stringify({ name: user.name, email: user.email, password: user.password, role: "CUSTOMER" }) });
      alert("Account created successfully. Please log in.");
      navigate("/login");
    } catch (error) { alert(`Signup failed: ${error.message}`); }
  };

  return (
    <div className="signup-page">
      <div className="signup-card">

        <h1>Create Account 🎉</h1>

        <p>Join Evora and start exploring events.</p>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={user.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={user.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={user.password}
          onChange={handleChange}
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={user.confirmPassword}
          onChange={handleChange}
        />

        <button onClick={handleSignup}>
          Create Account
        </button>

        <span>
          Already have an account?{" "}
          <Link to="/login">
            <b>Login</b>
          </Link>
        </span>

      </div>
    </div>
  );
}

export default Signup;
