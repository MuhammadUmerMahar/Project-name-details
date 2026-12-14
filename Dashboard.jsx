import React from "react";

export default function Dashboard({ user, onNavigate = () => {} }) {
  const firstName = (user?.name || "there").trim().split(/\s+/)[0];

  return (
    <section className="dashboard">
      <div className="dashboard-welcome">
        <div>
          <p className="eyebrow">CAREPOINT USER PORTAL</p>
          <h1>Welcome back, {firstName}.</h1>
          <p>Your healthcare journey, organized in one place.</p>
        </div>
        <div className="dashboard-avatar" aria-hidden="true">{(user?.name?.trim()?.charAt(0) || "U").toUpperCase()}</div>
      </div>

      <div className="dashboard-profile-strip">
        <div><span className="dashboard-label">Account name</span><strong>{user?.name || "CarePoint user"}</strong></div>
        <div><span className="dashboard-label">Email address</span><strong>{user?.email || "Not available"}</strong></div>
        <div><span className="dashboard-label">Account type</span><strong>{user?.role || "Patient"}</strong></div>
      </div>

      <div className="dashboard-section-heading">
        <h2>Your dashboard</h2>
        <p>Choose what you would like to do next.</p>
      </div>

      <div className="dashboard-grid">
        <button className="dashboard-card" type="button" onClick={() => onNavigate("appointments")}>
          <span className="dashboard-card-icon" aria-hidden="true">+</span>
          <strong>Book an appointment</strong>
          <span>Find a healthcare professional and request a visit.</span>
          <span className="dashboard-card-link">Get started →</span>
        </button>
        <button className="dashboard-card" type="button" onClick={() => onNavigate("profile")}>
          <span className="dashboard-card-icon" aria-hidden="true">◎</span>
          <strong>My profile</strong>
          <span>View and update your contact and account information.</span>
          <span className="dashboard-card-link">View profile →</span>
        </button>
        <button className="dashboard-card" type="button" onClick={() => onNavigate("home")}>
          <span className="dashboard-card-icon" aria-hidden="true">⌕</span>
          <strong>Find a doctor</strong>
          <span>Explore doctors by name, specialty, or location.</span>
          <span className="dashboard-card-link">Explore doctors →</span>
        </button>
      </div>

      <div className="dashboard-note">
        <strong>Good to know</strong>
        <p>Appointment history and medical records will appear here once those features are connected to the backend.</p>
      </div>
    </section>
  );
}
