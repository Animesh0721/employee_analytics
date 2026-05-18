import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('employeeAppUser');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('employeeAppToken') || '');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      delete api.defaults.headers.common.Authorization;
    }
  }, [token]);

  const login = async (credentials) => {
    setLoading(true);
    const response = await api.post('/auth/login', credentials);
    setUser(response.data.user);
    setToken(response.data.token);
    localStorage.setItem('employeeAppUser', JSON.stringify(response.data.user));
    localStorage.setItem('employeeAppToken', response.data.token);
    setLoading(false);
  };

  const signup = async (payload) => {
    setLoading(true);
    const response = await api.post('/auth/signup', payload);
    setUser(response.data.user);
    setToken(response.data.token);
    localStorage.setItem('employeeAppUser', JSON.stringify(response.data.user));
    localStorage.setItem('employeeAppToken', response.data.token);
    setLoading(false);
  };

  const logout = () => {
    setUser(null);
    setToken('');
    localStorage.removeItem('employeeAppUser');
    localStorage.removeItem('employeeAppToken');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
