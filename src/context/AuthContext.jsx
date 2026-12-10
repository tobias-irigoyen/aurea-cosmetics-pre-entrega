import { useEffect, useState, useMemo, useCallback } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
} from "firebase/auth";
import { auth } from "@/firebase/config";
import { AuthContext } from "./auth-context";

// Único email con permisos de administrador (ver .env)
const ADMIN_EMAIL = (import.meta.env.VITE_ADMIN_EMAIL || "").trim().toLowerCase();

const getAuthOrThrow = () => {
  if (!auth) {
    const error = new Error("Firebase no está configurado.");
    error.code = "app/not-configured";
    throw error;
  }
  return auth;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // Mientras Firebase no responde por primera vez no sabemos si hay sesión
  const [loading, setLoading] = useState(Boolean(auth));
  // Se incrementa cuando cambia el perfil (el objeto user es el mismo)
  const [profileVersion, setProfileVersion] = useState(0);

  useEffect(() => {
    if (!auth) return undefined;
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const login = useCallback(async (email, password) => {
    const credential = await signInWithEmailAndPassword(getAuthOrThrow(), email.trim(), password);
    return credential.user;
  }, []);

  const register = useCallback(async (name, email, password) => {
    const credential = await createUserWithEmailAndPassword(getAuthOrThrow(), email.trim(), password);
    await updateProfile(credential.user, { displayName: name.trim() });
    // updateProfile actualiza el mismo objeto user pero no dispara
    // onAuthStateChanged: forzamos un nuevo render para mostrar el nombre.
    setUser(credential.user);
    setProfileVersion((version) => version + 1);
    return credential.user;
  }, []);

  const logout = useCallback(() => signOut(getAuthOrThrow()), []);

  const isAdmin = Boolean(ADMIN_EMAIL && user?.email && user.email.toLowerCase() === ADMIN_EMAIL);

  const value = useMemo(
    () => ({ user, loading, isAdmin, login, register, logout, profileVersion }),
    [user, loading, isAdmin, login, register, logout, profileVersion]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
