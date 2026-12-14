import React, { useState } from "react";
import "./App.css";
import Navbar from "./Navbar";
import FindDoctorSearch from "./FindDoctorSearch";
import AppointmentFormIC from "./AppointmentFormIC";
import GiveReviews from "./GiveReviews";
import ProfileCard from "./ProfileCard";
import Login from "./Login";
import Sign_Up from "./Sign_Up";
import Dashboard from "./Dashboard";
import AboutUs from "./AboutUs";
import { NotificationProvider, useNotification } from "./Notification";

function CarePointContent() {
  const [page, setPage] = useState("home");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [user, setUser] = useState(null);
  const { showNotification } = useNotification();

  const navigate = (destination) => {
    const next = destination.replace(/^\//, "") || "home";
    setPage(next === "appointments" ? "appointments" : next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    navigate("dashboard");
    showNotification("Welcome to CarePoint, " + loggedInUser.name + "!", "success");
  };

  const handleSignup = () => {
    navigate("login");
    showNotification("Account created successfully. Please log in.", "success");
  };

  const handleLogout = () => {
    setUser(null);
    showNotification("You have logged out.", "info");
    navigate("home");
  };

  const handleAppointment = (details) => {
    showNotification("Appointment request received for " + details.name + ".", "success");
    setSelectedDoctor(null);
    setPage("home");
  };

  return (
    <div className="carepoint-app">
      <Navbar user={user} onLogout={handleLogout} onNavigate={navigate} />
      <main className="page-shell">
        {page === "home" && (
          <>
            <section className="hero">
              <p className="eyebrow">CARE THAT COMES FIRST</p>
              <h1>Your health, our priority.</h1>
              <p>Find trusted healthcare professionals and request an appointment with ease.</p>
              <button className="primary-button" onClick={() => navigate("appointments")}>Book an appointment</button>
            </section>
            <section className="content-section">
              <h2>Find the right doctor</h2>
              <FindDoctorSearch onSelectDoctor={(doctor) => { setSelectedDoctor(doctor); setPage("appointments"); }} />
            </section>
            <section className="content-section"><AboutUs /></section>
            <section className="content-section">
              <GiveReviews onSubmit={() => showNotification("Thank you for sharing your review.", "success")} />
            </section>
          </>
        )}
        {page === "dashboard" && user && <Dashboard user={user} onNavigate={navigate} />}
        {page === "appointments" && (
          <section className="content-section narrow">
            <h1>Book an Appointment</h1>
            {selectedDoctor && <p className="selected-doctor">Selected doctor: <strong>{selectedDoctor.name}</strong> — {selectedDoctor.specialty}</p>}
            <AppointmentFormIC onSubmit={handleAppointment} />
            <button className="text-button" onClick={() => navigate(user ? "dashboard" : "home")}>Back</button>
          </section>
        )}
        {page === "login" && <section className="content-section narrow"><Login onLogin={handleLogin} /></section>}
        {page === "signup" && <section className="content-section narrow"><Sign_Up onSignup={handleSignup} /></section>}
        {page === "profile" && user && (
          <section className="content-section">
            <ProfileCard
              profile={{ ...user, specialty: user.role }}
              onSave={(profile) => {
                setUser((current) => ({ ...current, ...profile, role: profile.specialty }));
                showNotification("Profile updated for this session.", "success");
              }}
            />
          </section>
        )}
        {!["home", "dashboard", "appointments", "login", "signup", "profile"].includes(page) && (
          <section className="content-section narrow">
            <h1>Page not found</h1>
            <button className="primary-button" onClick={() => navigate(user ? "dashboard" : "home")}>Go back</button>
          </section>
        )}
      </main>
      <footer className="site-footer">© {new Date().getFullYear()} CarePoint. Healthcare made easier.</footer>
    </div>
  );
}

export default function App() {
  return <NotificationProvider><CarePointContent /></NotificationProvider>;
}
