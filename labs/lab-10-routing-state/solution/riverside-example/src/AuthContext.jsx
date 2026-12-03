// REFERENCE ONLY — do not copy for your own submission.
// AuthContext as in the deck: the token starts from localStorage and the
// shared value is { isLoggedIn, signIn, signOut }. Unlike the lab, Riverside
// has a real backend, so signIn asks the API for a JWT. The token is also
// shared because the tickets requests need it.

import { createContext, useContext, useState } from "react";
import { loginUser } from "./api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  async function signIn(email, password) {
    if (!email.trim() || !password.trim()) throw new Error("Email and password are required.");
    const newToken = await loginUser({ email, password });
    localStorage.setItem("token", newToken);
    setToken(newToken);
  }

  function signOut() {
    localStorage.removeItem("token");
    setToken(null);
  }

  const value = { isLoggedIn: Boolean(token), token, signIn, signOut };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
