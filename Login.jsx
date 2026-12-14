import React, { useState } from "react";

const LOGIN_API_URL = "https://carepoint-healthcare-app.vercel.app/api/login";

export default function Login({ onLogin }) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(LOGIN_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.message || result.error || "Login failed. Check your credentials.");
      }
      if (!result.user || !result.user.email) {
        throw new Error("Login response did not include the user profile.");
      }
      if (typeof onLogin === "function") {
        onLogin(result.user);
      } else {
        setMessage("Login successful, but dashboard navigation is unavailable.");
      }
    } catch (error) {
      setMessage(error.message || "Unable to connect to the authentication service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>Welcome Back</h1>
        <p>Log in to your CarePoint account.</p>
        <label htmlFor="email">Email Address</label>
        <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Enter your email address" autoComplete="email" required />
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Enter your password" autoComplete="current-password" required />
        <button type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
        {message && <p className="form-message--error" role="alert">{message}</p>}
      </form>
    </main>
  );
}
