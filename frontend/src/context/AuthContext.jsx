/* eslint-disable react-refresh/only-export-components */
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
        // A 401 status is expected if the user is a guest (not logged in), so handle it silently
        if (error.response?.status !== 401) {
          console.error("Error fetching user:", error);
        }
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
    Update User Profile Info dynamically
  */
  const updateUser = (userData) => {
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
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
