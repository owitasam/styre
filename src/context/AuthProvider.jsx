import { useCallback, useEffect, useMemo, useState } from "react";
import {
  fetchCurrentUser,
  loginAccount,
  logoutAccount,
  registerAccount,
} from "../api/index.js";
import AuthContext from "./AuthContext.jsx";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    let active = true;

    fetchCurrentUser()
      .then(({ data }) => {
        if (active) setUser(data.user);
      })
      .catch((error) => {
        if (!active || error.response?.status === 401) return;
        console.error("Unable to load the customer session:", error);
        setAuthError("Unable to check your sign-in status. Please try again.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const register = useCallback(async (account) => {
    const { data } = await registerAccount(account);
    setUser(data.user);
    setAuthError(null);
    return data.user;
  }, []);

  const login = useCallback(async (credentials) => {
    const { data } = await loginAccount(credentials);
    setUser(data.user);
    setAuthError(null);
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    await logoutAccount();
    setUser(null);
    setAuthError(null);
  }, []);

  const value = useMemo(
    () => ({ user, isLoading, authError, register, login, logout }),
    [user, isLoading, authError, register, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
