import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute  from './Routes/ProtectedRoute';
import ProfilePage from './Pages/ProfilePage';
import Login from './Pages/Login';
import Signup from './Pages/SignUp';
import Dashboard from './Pages/Dashboard';
import AdminPanel from './Pages/AdminPanel';
import Unauthorized from './Pages/Unauthorized';
import ForgotPassword from './Pages/ForgotPassword';
import ResetPassword from './Pages/ResetPassword';

function App() {
  return (
    <Router>
   
      <AuthProvider>
        <Routes>
     
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:otp" element={<ResetPassword />} />
          <Route path="/unauthorized" element={<Unauthorized />} />


          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['User','Admin']}>
                <Dashboard />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/admin-panel" 
            element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <AdminPanel />
              </ProtectedRoute>
            } 
          />


<Route 
  path="/profile" 
  element={
    <ProtectedRoute allowedRoles={['User','Admin']}>
      <ProfilePage />
    </ProtectedRoute>
  } 
/>
    
          <Route path="*" element={<Login />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
