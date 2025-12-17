import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-xl font-bold">
            CareerConnect
          </Link>
          
          <div className="flex items-center space-x-4">
            <Link to="/jobs" className="hover:text-blue-200">Jobs</Link>
            
            {isAuthenticated ? (
              <>
                {user.role === 'recruiter' && (
                  <Link to="/post-job" className="hover:text-blue-200">Post Job</Link>
                )}
                <Link to="/dashboard" className="hover:text-blue-200">Dashboard</Link>
                <span className="text-blue-200">Hi, {user.name}</span>
                <button 
                  onClick={handleLogout}
                  className="bg-blue-700 px-3 py-1 rounded hover:bg-blue-800"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-blue-200">Login</Link>
                <Link to="/register" className="bg-blue-700 px-3 py-1 rounded hover:bg-blue-800">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;