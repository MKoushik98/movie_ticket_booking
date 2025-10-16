import React, { useContext } from "react";

import { useNavigate } from "react-router-dom";
import "./Header.css";
import { AuthContext } from "../Context/AuthContext";

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header-left">
        <span className="logo">QuickShow</span>
      </div>

      <nav className="header-nav">
        <a href="#">Home</a>
        <a href="#">Movies</a>
        <a href="#">Theatres</a>
        <a href="#">Releases</a>
      </nav>

      <div className="header-right">
        {user.isLoggedIn ? (
          <div className="user-info">
            <span className="username">👋 {user.username}</span>
            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </div>
        ) : (
          <button className="login-btn" onClick={() => navigate("/login")}>
            Log In
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
