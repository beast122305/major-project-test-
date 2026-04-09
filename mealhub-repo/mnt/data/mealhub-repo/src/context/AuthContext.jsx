import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

const USERS_KEY = 'mealhub_users';
const SESSION_KEY = 'mealhub_current_user';

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => JSON.parse(localStorage.getItem(USERS_KEY) || '[]'));
  const [currentUser, setCurrentUser] = useState(() =>
    JSON.parse(localStorage.getItem(SESSION_KEY) || 'null')
  );

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
  }, [currentUser]);

  const signup = ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const exists = users.some((user) => user.email === normalizedEmail);

    if (exists) {
      return { ok: false, message: 'An account with that email already exists.' };
    }

    const newUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      password,
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser({ id: newUser.id, name: newUser.name, email: newUser.email });
    return { ok: true };
  };

  const login = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const match = users.find(
      (user) => user.email === normalizedEmail && user.password === password
    );

    if (!match) {
      return { ok: false, message: 'Incorrect email or password.' };
    }

    setCurrentUser({ id: match.id, name: match.name, email: match.email });
    return { ok: true };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const value = useMemo(
    () => ({ currentUser, signup, login, logout }),
    [currentUser, users]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
