import { useAuth } from '../context/AuthContext';
import AdminUsers from './AdminUsers';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white shadow rounded-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Welcome, {user.name}!</h1>
            <p className="text-gray-600 mt-1">Role: <span className="font-medium">{user.role}</span></p>
          </div>
          <button 
            onClick={logout} 
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>

   
        {user.role === 'Admin' && (
          <div>
            <AdminUsers />
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
