import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";
import "../styles/Profile.css";
import profileBg from "../assets/profile.png";

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div
      className="profile-wrapper"
      style={{ backgroundImage: `url(${profileBg})` }}
    >
      {/* 🌫 Overlay */}
      <div className="bg-overlay" />

      {/* 🔤 Jumbled Typography */}
      <div className="jumble-text">
        <span className="jt-1">PRO</span>
        <span className="jt-2">FILE</span>
        <span className="jt-3">USER</span>
        <span className="jt-4">* * *</span>
      </div>

      {/* 🧍 Profile Card */}
      <div className="profile-content">
        <div className="avatar-circle">
          {user?.email?.charAt(0).toUpperCase()}
        </div>

        <h1>Hi, WELCOME!!</h1>
        <p className="role">HERE ARE YOUR DETAILS</p>

        <div className="info-grid">
          <div>
            <span>Email</span>
            <p>{user?.email}</p>
          </div>

          <div>
            <span>Provider</span>
            <p>{user?.providerData[0]?.providerId}</p>
          </div>

          <div className="uid-box">
            <span>User ID</span>
            <p>{user?.uid}</p>
          </div>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Profile;
