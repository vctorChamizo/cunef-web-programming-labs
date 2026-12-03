// REFERENCE ONLY — do not copy for your own submission.
// src/AuthContext.jsx — simulated session shared through Context.
// JSONPlaceholder does not authenticate: the real JWT belongs to Práctica 2.

import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  async function signIn(email, password) {
    if (!email.trim() || !password.trim()) {
      throw new Error("Email and password are required.");
    }
    const simulatedToken = "fake-token";
    localStorage.setItem("token", simulatedToken);
    setToken(simulatedToken);
  }

  function signOut() {
    localStorage.removeItem("token");
    setToken(null);
  }

  const value = { isLoggedIn: Boolean(token), signIn, signOut };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
