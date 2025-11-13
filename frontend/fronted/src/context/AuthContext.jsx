import { createContext, useContext, useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [accessToken, setAccessToken] = useState(() => localStorage.getItem('accessToken') || null);
  const [loading, setLoading] = useState(true);


  const login = async (email, password) => {
    try {
      const res = await axiosInstance.post('/login', { email, password });
      const { accessToken, user } = res.data;

      setUser(user);
      setAccessToken(accessToken);

      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('accessToken', accessToken);

      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
      navigate('/dashboard');
    } catch (err) {
      console.error(err.response?.data?.message || err.message);
    }
  };


  const logout = async () => {
    setUser(null);
    setAccessToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('accessToken');
    try { await axiosInstance.post('/logout'); } catch {}
    navigate('/login');
  };


  useEffect(() => {
    const interceptor = axiosInstance.interceptors.response.use(
      res => res,
      async err => {
        const originalRequest = err.config;
        if (err.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          try {
            const tokenRes = await axiosInstance.post('/refresh-token');
            const newAccessToken = tokenRes.data.accessToken;

            setAccessToken(newAccessToken);
            localStorage.setItem('accessToken', newAccessToken);

            axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${newAccessToken}`;
            originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;

            return axiosInstance(originalRequest);
          } catch {
            logout();
          }
        }
        return Promise.reject(err);
      }
    );

    setLoading(false);
    return () => axiosInstance.interceptors.response.eject(interceptor);
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, accessToken, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
