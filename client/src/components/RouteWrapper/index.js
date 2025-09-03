import React from "react";
import { Navigate } from "react-router-dom";
import { loggedIn } from "../../utils/auth";

export default function ProtectedRoute({ children }) {
  return loggedIn() ? children : <Navigate to="/" />;
}
