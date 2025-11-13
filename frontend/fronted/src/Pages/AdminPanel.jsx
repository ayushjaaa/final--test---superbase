import { useAuth } from '../context/AuthContext';

const AdminPanel = () => {
  const { user } = useAuth();
  return (
    <div className="p-6">
      <h1 className="text-2xl">Admin Panel</h1>
      <p>Only Admins can access this page</p>
      <p>Logged in as: {user.name}</p>
    </div>
  );
};

export default AdminPanel;
