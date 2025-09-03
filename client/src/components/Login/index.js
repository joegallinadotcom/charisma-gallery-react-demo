import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { loggedIn, login } from "../../utils/auth";

export default function LoginForm() {
  const [un, setUn] = useState("");
  const [pw, setPw] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    if (loggedIn()) {
      navigate("/admin/gallery");
    }
  }, [navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch("http://joegallina.com/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ un, pw }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Login failed");
      }

      login(result.token);
      navigate("/admin/gallery");
    } catch (err) {}
  };

  return (
    <>
      <form id="login" onSubmit={handleSubmit}>
        <label htmlFor="un">Username:</label>
        <input
          type="text"
          id="un"
          name="un"
          value={un}
          onChange={(event) => setUn(event.target.value)}
          required
        />
        <br />
        <label htmlFor="pw">Password:</label>
        <input
          type="password"
          id="pw"
          name="pw"
          value={pw}
          onChange={(event) => setPw(event.target.value)}
          required
        />
        <br />
        <button type="submit">Login</button>
      </form>
    </>
  );
}
