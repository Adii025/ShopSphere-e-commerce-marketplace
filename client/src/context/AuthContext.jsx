import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { apiRequest, getToken, setToken } from '../utils/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);

  const refreshProfile = useCallback(async () => {
    const token = getToken();
    if (!token) {
      setUser(null);
      setAddresses([]);
      setLoading(false);
      return;
    }
    try {
      const data = await apiRequest('/auth/me');
      setUser(data.user);
      setAddresses(data.addresses || []);
    } catch {
      setToken('');
      setUser(null);
      setAddresses([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  const login = async (email, password) => {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setToken(data.token);
    setUser(data.user);
    setLoading(false);
    try {
      const me = await apiRequest('/auth/me');
      setUser(me.user);
      setAddresses(me.addresses || []);
    } catch {
      // keep authenticated user from login response
    }
    return data.user;
  };

  const register = async (payload) => {
    const data = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    setToken(data.token);
    setUser(data.user);
    setAddresses([]);
    setLoading(false);
    return data.user;
  };

  const logout = () => {
    setToken('');
    setUser(null);
    setAddresses([]);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        addresses,
        loading,
        login,
        register,
        logout,
        refreshProfile,
        setAddresses,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
