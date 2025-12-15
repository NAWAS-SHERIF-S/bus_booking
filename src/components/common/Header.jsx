import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBus, FaUser, FaBars, FaTimes } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, isAuthenticated, logout, isAdmin } = useAuth();
  
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <FaBus className="text-primary-600 text-2xl" />
            <span className="text-xl font-bold text-gray-900">BusBooker</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            {isAuthenticated ? (
              <>
                <span 
                      className="text-gray-700 hover:text-primary-600 transition-colors cursor-pointer"
                      onClick={() => navigate(isAdmin() ? '/admin' : '/dashboard')}>
                  Dashboard
                </span>
                <div className="flex items-center space-x-2">
                  <FaUser className="text-gray-500" />
                  <span className="text-gray-700">{user?.name}</span>
                </div>
                <button onClick={handleLogout} 
                        className="btn-secondary">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-primary-600 transition-colors">
                  Login
                </Link>
                <Link to="/register" className="btn-primary">
                  Sign Up
                </Link>
              </>
            )}
          </nav>

          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            {isAuthenticated ? (
              <div className="space-y-2">
                <span 
                      className="block py-2 text-gray-700 cursor-pointer"
                      onClick={() => navigate(isAdmin() ? '/admin' : '/dashboard')}>
                  Dashboard
                </span>
                <div className="py-2 text-gray-700">{user?.name}</div>
                <button onClick={handleLogout} 
                        className="block w-full text-left py-2 text-gray-700">
                  Logout
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <Link to="/login" className="block py-2 text-gray-700">
                  Login
                </Link>
                <Link to="/register" className="block py-2 text-gray-700">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;