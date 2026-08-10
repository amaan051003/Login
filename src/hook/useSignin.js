import { useState } from "react";
import { getUsers, saveUser } from "./mockUserStore";

export const useSignin = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const resetSignup = () => {
    setData(null);
    setLoading(false);
    setError(null);
  };

  const signup = (name, email, password) => {
    setError(null);

    if (!name || !email || !password) {
      setError("Please complete all fields");
      return;
    }

    setLoading(true);

    const userExists = getUsers().some((u) => u.email === email);

    if (userExists) {
      setData(null);
      setError("User already exists");
    } else {
      const newUser = { name, email, password };
      saveUser(newUser);
      setData(newUser);
      setError(null);
    }

    setLoading(false);
  };

  return { data, loading, error, signup, resetSignup };
};
