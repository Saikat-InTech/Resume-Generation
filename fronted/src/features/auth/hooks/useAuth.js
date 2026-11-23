import { useContext } from "react";
import { authContext } from "../auth.context";

import { register, login, logout, getme } from "../services/auth.api";

export const useAuth = () => {
  const context = useContext(authContext);

  const { user, setUser, loading, setLoading } = context;

  const handleLogin = async (email, password) => {
    setLoading(true);

    const data = await login({ email, password });

    setUser(data.user);
    setLoading(false);
  };

  const handleRegister = async (username, email, password) => {
    setLoading(true);

    const data = await register({ username, email, password });

    setUser(data.user);
    setLoading(false);
  };

  const handleLogout = async () => {
    setLoading(true);

    await logout();

    setUser(null);
    setLoading(false);
  };

  const handleGetMe = async () => {
    setLoading(true);

    const data = await getme();

    setUser(data.user);
    setLoading(false);
  };

  return {
    user,
    loading,
    handleLogin,
    handleRegister,
    handleLogout,
    handleGetMe,
  };
};
