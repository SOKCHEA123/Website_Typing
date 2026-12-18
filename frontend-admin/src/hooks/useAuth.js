import { useEffect, useState } from "react";
import {
  canAccessAdminPanel,
  getCurrentUser,
  logoutAdmin,
} from "../service/authApi";
import { getAuthToken, setAuthToken } from "../service/client";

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
        if (!canAccessAdminPanel(currentUser)) {
          setAuthToken("");
          setUser(null);
          setLoginRequired(true);
          return;
        }
        setUser(currentUser);
        setLoginRequired(false);
      })
      .catch(() => {
        setAuthToken("");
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
    if (!canAccessAdminPanel(authenticatedUser)) {
      setAuthToken("");
      setUser(null);
      setLoginRequired(true);
      return;
    }
    setUser(authenticatedUser);
    setLoginRequired(false);
  }

  function logout() {
    logoutAdmin().catch((error) => {
      console.error("Could not revoke the admin session:", error);
    });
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