import React from "react";

export default function Navbar({ user, onLogout }) {
  const handleLogout = () => {
    // Clear the client-side authentication token and notify the parent app.
    sessionStorage.removeItem("authToken");

    if (typeof onLogout === "function") {
      onLogout();
    }
  };

  return (
    <nav className="navbar" aria-label="Main navigation">
      <a className="navbar-brand" href="/">
        CarePoint
      </a>

      <div className="navbar-links">
        <a href="/">Home</a>
        <a href="/appointments">Appointments</a>
      </div>

      <div className="navbar-account">
        {user ? (
          <>
            <span className="navbar-user">
              {user.name ? `Welcome, ${user.name}` : "My Account"}
            </span>
            <button type="button" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <a href="/login">Login</a>
            <a href="/signup">Sign Up</a>
          </>
        )}
      </div>
    </nav>
  );
}
