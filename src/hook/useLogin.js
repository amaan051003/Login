import { useState } from "react";
import {
  clearCurrentUser,
  getCurrentUser,
  getUsers,
  saveCurrentUser,
} from "./mockUserStore";

export const useLogin = () => {
  const [data, setData] = useState(() => getCurrentUser());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = (email, password, rememberUser = false) => {
    setError(null);

    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

    setLoading(true);

    const user = getUsers().find(
      (u) => u.email === email && u.password === password,
    );

    if (user) {
      setData(user);
      setError(null);

      if (rememberUser) {
        saveCurrentUser(user);
      } else {
        clearCurrentUser();
      }
    } else {
      setData(null);
      setError("Invalid email or password");
    }

    setLoading(false);
  };

  return { data, loading, error, login };
};
