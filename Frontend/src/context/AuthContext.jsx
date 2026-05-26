import { createContext, useContext, useMemo, useState } from "react";
import { loginUser, registerUser } from "../services/authService";
import { clearStoredUser, getStoredUser, storeUser } from "../utils/storage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser());

  async function login(values) {
    const data = await loginUser(values);
    const nextUser = {
      id: data.id,
      email: data.email,
      username: values.username || data.email,
      role: data.role || "user",
    };
    storeUser(nextUser);
    setUser(nextUser);
    return nextUser;
  }

  async function register(values) {
    const data = await registerUser(values);
    const nextUser = {
      id: data.id,
      email: data.email,
      username: data.username,
      role: values.role || "user",
    };
    storeUser(nextUser);
    setUser(nextUser);
    return nextUser;
  }

  function logout() {
    clearStoredUser();
    setUser(null);
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isArtist: user?.role === "artist",
      login,
      register,
      logout,
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
