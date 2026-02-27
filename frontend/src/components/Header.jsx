import React from "react";
import { Link, useNavigate } from "react-router-dom";
import transparentLogo from "../assets/transparentLogo.png";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header
      className="px-6 py-3 flex justify-between items-center sticky top-0 z-50"
      style={{
        background: "var(--color-primary)",
      }}
    >
      {/* LOGO */}
      <Link to="/">
        <img
          src={transparentLogo}
          alt="logo"
          className="h-10 object-contain"
        />
      </Link>

      {/* NAV LINKS */}
      <nav className="flex gap-6 text-white font-medium">
        <Link to="/" className="hover:opacity-80 transition">
          Home
        </Link>
        <Link to="/dashboard" className="hover:opacity-80 transition">
          Dashboard
        </Link>
      </nav>

      {/* ACTION BUTTONS (NO AUTH LOGIC) */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate("/login")}
          className="px-4 py-2 rounded-md font-medium"
          style={{
            background: "#ffffff",
            color: "var(--color-primary)",
          }}
        >
          Login
        </button>

        <button
          onClick={() => navigate("/register")}
          className="px-4 py-2 rounded-md font-medium text-white"
          style={{
            background: "rgba(255,255,255,0.2)",
          }}
        >
          Register
        </button>
      </div>
    </header>
  );
};

export default Header;