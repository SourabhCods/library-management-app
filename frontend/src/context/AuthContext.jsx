import React, { createContext, useState, useEffect } from 'react';
import API from '../api/api';

export const AuthContext = createContext();

export function AuthProvider({ children }){
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')||'null'));

  const login = async (userId, password) => {
    const res = await API.post('/auth/login', { userId, password });
    const { token, user } = res.data;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
    return user;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  useEffect(()=> {
    const t = localStorage.getItem('token');
    if(!t) setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
