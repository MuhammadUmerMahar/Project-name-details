import React from "react";

export default function Navbar({ user, onLogout, onNavigate = () => {} }) {
  const navigate = (event, destination) => {
    event.preventDefault();
    onNavigate(destination);
  };

  return (
    <nav className="navbar" aria-label="Main navigation">
      <a className="navbar-brand" href="/" onClick={(event) => navigate(event, "home")}>CarePoint</a>
      <div className="navbar-links">
        <a href="/" onClick={(event) => navigate(event, "home")}>Home</a>
        <a href="/appointments" onClick={(event) => navigate(event, "appointments")}>Appointments</a>
        {user && <a href="/dashboard" onClick={(event) => navigate(event, "dashboard")}>Dashboard</a>}
      </div>
      <div className="navbar-account">
        {user ? (
          <>
            <a href="/profile" onClick={(event) => navigate(event, "profile")}>{user.name ? "Welcome, " + user.name : "My Profile"}</a>
            <button type="button" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <a href="/login" onClick={(event) => navigate(event, "login")}>Login</a>
            <a href="/signup" onClick={(event) => navigate(event, "signup")}>Sign Up</a>
          </>
        )}
      </div>
    </nav>
  );
}
