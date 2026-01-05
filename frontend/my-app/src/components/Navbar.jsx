import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Navbar.css";

const Navbar = ({ theme, toggleTheme }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      {/* BRAND */}
      <div className="nav-left analytics-brand">
        <span className="analytics-main">Analytics</span>

        {/* Jumbled background text */}
        <div className="analytics-jumble">
          <span className="aj-1">ANA</span>
          <span className="aj-2">LY</span>
          <span className="aj-3">TICS</span>
        </div>
      </div>

      {/* LINKS */}
      <div className="nav-links">
        {user ? (
          <>
            <Link to="/">Dashboard</Link>
            <button
              className="profile-btn"
              onClick={() => navigate("/profile")}
            >
              👤 Profile
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>

      <button className="theme-btn" onClick={toggleTheme}>
        {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
      </button>
    </nav>
  );
};

export default Navbar;
