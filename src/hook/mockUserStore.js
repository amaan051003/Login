const USERS_KEY = "authUsers";
const CURRENT_USER_KEY = "currentUser";

const starterUsers = [{ email: "test@example.com", password: "password123" }];

const canUseStorage = () => typeof window !== "undefined" && window.localStorage;

export const getUsers = () => {
  if (!canUseStorage()) {
    return starterUsers;
  }

  const storedUsers = localStorage.getItem(USERS_KEY);

  if (!storedUsers) {
    localStorage.setItem(USERS_KEY, JSON.stringify(starterUsers));
    return starterUsers;
  }

  try {
    return JSON.parse(storedUsers);
  } catch {
    localStorage.setItem(USERS_KEY, JSON.stringify(starterUsers));
    return starterUsers;
  }
};

export const saveUser = (user) => {
  const users = getUsers();
  const nextUsers = [...users, user];

  if (canUseStorage()) {
    localStorage.setItem(USERS_KEY, JSON.stringify(nextUsers));
  }

  return nextUsers;
};

export const getCurrentUser = () => {
  if (!canUseStorage()) {
    return null;
  }

  const storedUser = localStorage.getItem(CURRENT_USER_KEY);

  if (!storedUser) {
    return null;
  }

  try {
    return JSON.parse(storedUser);
  } catch {
    localStorage.removeItem(CURRENT_USER_KEY);
    return null;
  }
};

export const saveCurrentUser = (user) => {
  if (canUseStorage()) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  }
};

export const clearCurrentUser = () => {
  if (canUseStorage()) {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
};
