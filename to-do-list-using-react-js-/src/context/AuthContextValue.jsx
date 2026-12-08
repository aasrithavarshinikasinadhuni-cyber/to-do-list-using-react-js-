/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useState } from 'react';

export const AuthContext = createContext(null);

const STORAGE_KEY = 'todo-user';

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

// Google returns a signed JWT; its payload holds the profile (name, email, picture).
function decodeGoogleCredential(credential) {
  const base64 = credential.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
  const json = decodeURIComponent(
    atob(base64)
      .split('')
      .map((char) => '%' + char.charCodeAt(0).toString(16).padStart(2, '0'))
      .join('')
  );
  return JSON.parse(json);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const login = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedPassword = password.trim();
    const validUser = normalizedEmail === 'student@gmail.com' && normalizedPassword === 'todo@123';

    if (validUser) {
      setUser({ email: normalizedEmail, name: 'Student', provider: 'email' });
      return true;
    }

    setUser(null);
    return false;
  };

  const loginWithGoogle = (credential) => {
    try {
      const profile = decodeGoogleCredential(credential);
      setUser({
        email: profile.email,
        name: profile.name || profile.email,
        picture: profile.picture,
        provider: 'google',
      });
      return true;
    } catch {
      return false;
    }
  };

  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    isAuthenticated: Boolean(user),
    login,
    loginWithGoogle,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
