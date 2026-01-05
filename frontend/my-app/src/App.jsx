import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";
import { useAuth } from "./context/AuthContext";
import Profile from "./pages/Profile";

import "./App.css";

function App() {
  const [theme, setTheme] = useState("dark");
  const { user } = useAuth();

  return (
    <div className={`app ${theme}`}>
      {/* ✅ Show navbar ONLY when logged in */}
      {user && (
        <Navbar
          theme={theme}
          toggleTheme={() =>
            setTheme(theme === "dark" ? "light" : "dark")
          }
        />
      )}

      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
  path="/profile"
  element={
    <PrivateRoute>
      <Profile />
    </PrivateRoute>
  }
/>


        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;
