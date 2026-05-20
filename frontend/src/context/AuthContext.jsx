import { createContext, useContext, useEffect, useState } from "react";

import { getCurrentUser, logoutUser } from "../APIS/authApi";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  /*
    Restore User
  */

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getCurrentUser();

        setUser(res.data);
      } catch (error) {
        console.error("Error fetching user:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  /*
    Login
  */

  const login = (userData) => {
    setUser(userData);
  };

  /*
    Logout
  */

  const logout = async () => {
    try {
      await logoutUser();

      setUser(null);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
