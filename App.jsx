import React from "react";
import "./App.css";
import {
  NotificationProvider,
  useNotification,
} from "./Notification";

function AppContent() {
  const { showNotification } = useNotification();

  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1>Paradise Nursery</h1>
        <p>
          Welcome to Paradise Nursery,
          your destination for beautiful plants
          and a greener lifestyle.
        </p>
        <button
          type="button"
          onClick={() =>
            showNotification("Welcome to Paradise Nursery!", "success")
          }
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <NotificationProvider>
      <AppContent />
    </NotificationProvider>
  );
}

export default App;
