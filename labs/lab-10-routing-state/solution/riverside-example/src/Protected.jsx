// REFERENCE ONLY — do not copy for your own submission.
// Protects member-only routes and redirects anonymous users to the login page.

import { Navigate } from "react-router";
import { useAuth } from "./AuthContext.jsx";

export default function Protected({ children }) {
  const { isLoggedIn } = useAuth();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return children;
}
