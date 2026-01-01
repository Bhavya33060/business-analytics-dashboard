import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Navbar from "./components/Navbar";
import { useState } from "react";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("dark");

  return (
    <BrowserRouter>
      <div className={`app ${theme}`}>
        <Navbar
          theme={theme}
          toggleTheme={() =>
            setTheme(theme === "dark" ? "light" : "dark")
          }
        />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* 🔥 fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
