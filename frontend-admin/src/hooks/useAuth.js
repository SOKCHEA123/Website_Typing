import { useEffect, useState } from "react";
import { getCurrentUser, logoutAdmin } from "../service/authApi";
import { getAuthToken } from "../service/client";

export default function useAuth() {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [loginRequired, setLoginRequired] = useState(false);

  useEffect(() => {
    let active = true;

    if (!getAuthToken()) {
      setUser(null);
      setLoginRequired(true);
      setAuthChecked(true);
      return () => {
        active = false;
      };
    }

    getCurrentUser()
      .then((currentUser) => {
        if (!active) return;
        setUser(currentUser);
        setLoginRequired(false);
      })
      .catch(() => {
        logoutAdmin();
        if (!active) return;
        setUser(null);
        setLoginRequired(true);
      })
      .finally(() => {
        if (active) setAuthChecked(true);
      });

    return () => {
      active = false;
    };
  }, []);

  function setAuthenticatedUser(authenticatedUser) {
    setUser(authenticatedUser);
    setLoginRequired(false);
  }

  function logout() {
    logoutAdmin();
    setUser(null);
    setLoginRequired(true);
  }

  return {
    user,
    authChecked,
    loginRequired,
    setAuthenticatedUser,
    logout,
  };
}