import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = ({ isLoggedIn, onLogout }) => {
  const navigate = useNavigate();

  // Handle logout and redirect to home page
  function handleLogout() {
    onLogout();
    navigate("/");
  }

  return (
    <>
      <header className="header">
        <h1>SkillBridge</h1>
      </header>
      <nav className="nav-links" aria-label="Main navigation">
        <div className="nav-center">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/about">About</Link>
        </div>

        <div className="nav-right">
          {isLoggedIn ? (
            <button
              type="button"
              className="logout-link"
              onClick={handleLogout}
            >
              Log out
            </button>
          ) : (
            <>
              <Link to="/login" className="login-link">
                Login
              </Link>

              <Link to="/register" className="register-link">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </>
  );
};

export default Header;
