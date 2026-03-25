'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { getUser, login, logout } from '@/lib/auth';
import { useRouter } from 'next/navigation';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const router = useRouter()

  useEffect(() => {
   setLoading(true)
    const token = Cookies.get('token');
    if (token) {
         getUser()
        .then(res => setUser(res))
        .catch(() => Cookies.remove('token'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const userLogin = async (credentials) => {
  
    setLoading(true)
    try{
      const res = await login(credentials)
      Cookies.set('token',res.token,{expires:7})
      setUser(res.user)
      return res
    }catch(e){
      setError(e?.response?.data.errors)
      Cookies.remove('token')
    }finally{
      setLoading(false)
    }
  }

  const userLogout = async () => {
    
    setLoading(true)
    try{
      const res = await logout()
      Cookies.remove('token')
      setUser(null)
      return res
    }catch(e){
      setError(e?.response?.data.errors)
      Cookies.remove('token')
    }finally{
      setLoading(false)
    }
  }

  return (
    <AuthContext.Provider value={{ loading, user, userLogin, userLogout, error}}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);