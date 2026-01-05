import { Link, useNavigate } from "react-router-dom";
import "../styles/Auth.css";
import signupImg from "../assets/signup.jpg";
import bgSignup from "../assets/bg-collage.jpg";

import { useState } from "react";

import { auth, googleProvider, db } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";

import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";

const Signup = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ===============================
  // EMAIL / PASSWORD SIGNUP
  // ===============================
  const handleSignup = async () => {
    try {
      const res = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // 🔥 Save user in Firestore using UID
      await setDoc(doc(db, "users", res.user.uid), {
        uid: res.user.uid,
        email: res.user.email,
        provider: "password",
        role: "user",
        createdAt: serverTimestamp(),
      });

      alert("Account created successfully! Please login.");

      // logout after signup
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      alert(error.message);
    }
  };

  // ===============================
  // GOOGLE SIGNUP
  // ===============================
  const handleGoogleSignup = async () => {
    try {
      const res = await signInWithPopup(auth, googleProvider);

      const userRef = doc(db, "users", res.user.uid);
      const userSnap = await getDoc(userRef);

      // 🔒 Save only if user does not exist
      if (!userSnap.exists()) {
        await setDoc(userRef, {
          uid: res.user.uid,
          email: res.user.email,
          provider: "google",
          role: "user",
          createdAt: serverTimestamp(),
        });
      }

      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div
      className="auth-container"
      style={{ backgroundImage: `url(${bgSignup})` }}
    >
      <div className="auth-card">
        <div className="auth-image">
          <img src={signupImg} alt="Signup" />
        </div>

        <div className="auth-form">
          <h2>Create an account</h2>

          <button className="google-btn" onClick={handleGoogleSignup}>
            Create account with Google
          </button>

          <div className="divider">or</div>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="primary-btn" onClick={handleSignup}>
            Create an account
          </button>

          <p className="switch-text">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
