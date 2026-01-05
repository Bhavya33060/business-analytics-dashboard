import { Link, useNavigate } from "react-router-dom";
import "../styles/Auth.css";
import loginImg from "../assets/login.jpg";
import bgLogin from "../assets/bg-collage1.jpg";

import { auth, googleProvider } from "../firebase";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { useState } from "react";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleGoogleLogin = async () => {
  try {
    await signInWithPopup(auth, googleProvider);
    navigate("/");
  } catch (error) {
    alert(error.message);
  }
};


  return (
    <div
      className="auth-container"
      style={{ backgroundImage: `url(${bgLogin})` }}
    >
      <div className="auth-card">
        <div className="auth-image">
          <img src={loginImg} alt="Login" />
        </div>

        <div className="auth-form">
          <h2>Welcome back</h2>

          <input
            type="email"
            placeholder="Email Address"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="primary-btn" onClick={handleLogin}>
            Login
          </button>

          <button className="google-btn" onClick={handleGoogleLogin}>
            Login with Google
          </button>

          <p className="switch-text">
            Don’t have an account? <Link to="/signup">Signup</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
