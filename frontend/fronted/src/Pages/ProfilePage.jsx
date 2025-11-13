import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axiosInstance from '../api/axiosInstance';

const ProfilePage = () => {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');


  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axiosInstance.get('/profile');
        setForm({ name: res.data.name, email: res.data.email });
      } catch (err) {
        console.error(err.response?.data?.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axiosInstance.put('/profile', form);
      setUser(prev => ({ ...prev, name: res.data.name, email: res.data.email }));
      localStorage.setItem('user', JSON.stringify({ ...user, name: res.data.name, email: res.data.email }));
      setMessage('Profile updated successfully!');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error updating profile');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded">
      <h2 className="text-2xl mb-4">My Profile</h2>
      {message && <p className="mb-4 text-green-500">{message}</p>}
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="w-full p-2 border mb-4" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full p-2 border mb-4" />
        <button type="submit" className="w-full p-2 bg-blue-500 text-white">Update Profile</button>
      </form>
    </div>
  );
};

export default ProfilePage;
