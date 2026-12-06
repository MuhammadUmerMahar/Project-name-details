
import React from "react";
import "./App.css";

function App() {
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
          onClick={() => alert("Welcome to Paradise Nursery!")}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
