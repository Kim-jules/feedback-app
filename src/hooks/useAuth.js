"use client";

import { useDispatch, useSelector } from "react-redux";
import { loginUser, registerUser, logout } from "@/features/auth/authSlice";

export function useAuth() {
  const dispatch = useDispatch();
  const { user, token, loading, error } = useSelector((state) => state.auth);

  const login = (email, password) => {
    return dispatch(loginUser({ email, password }));
  };

  const register = (username, email, password) => {
    return dispatch(registerUser({ username, email, password }));
  };

  const signOut = () => {
    dispatch(logout());
  };

  return {
    user,
    token,
    loading,
    error,
    login,
    register,
    signOut,
    isAuthenticated: !!token,
  };
}
