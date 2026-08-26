import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaParking } from 'react-icons/fa';
import { FiUser, FiLogOut, FiGrid, FiChevronDown } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  // Close user menu on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    setIsMenuOpen(false);
    navigate(ROUTES.HOME);
  };

  const dashboardRoute = user?.role === 'host' ? ROUTES.HOST_DASHBOARD : ROUTES.DRIVER_DASHBOARD;

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to={ROUTES.HOME} className="flex items-center gap-2">
            <FaParking className="text-primary-600 text-2xl" />
            <span className="text-xl font-bold text-gray-900">
              Park<span className="text-primary-600">Spot</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to={ROUTES.SEARCH} className="text-gray-600 hover:text-primary-600 font-medium transition-colors">
              Find Parking
            </Link>
            {isAuthenticated && user.role === 'host' ? (
              <Link to={ROUTES.HOST_ADD_LISTING} className="text-gray-600 hover:text-primary-600 font-medium transition-colors">
                List Your Space
              </Link>
            ) : (
              <Link to={ROUTES.HOST_DASHBOARD} className="text-gray-600 hover:text-primary-600 font-medium transition-colors">
                List Your Space
              </Link>
            )}
            {!isAuthenticated && (
              <a href="#how-it-works" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">
                How It Works
              </a>
            )}
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              /* User Menu (Logged In) */
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                    <FiUser className="text-primary-600 text-sm" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 max-w-[120px] truncate">
                    {user.name.split(' ')[0]}
                  </span>
                  <FiChevronDown className={`text-gray-400 text-sm transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                      <span className="inline-block mt-1 text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full capitalize">
                        {user.role}
                      </span>
                    </div>

                    <Link
                      to={dashboardRoute}
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <FiGrid className="text-gray-400" /> Dashboard
                    </Link>
                    <Link
                      to={ROUTES.PROFILE}
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <FiUser className="text-gray-400" /> Profile
                    </Link>

                    <hr className="my-1 border-gray-100" />

                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors w-full text-left"
                    >
                      <FiLogOut className="text-red-400" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Auth Buttons (Not Logged In) */
              <>
                <Link to={ROUTES.LOGIN} className="text-gray-700 hover:text-primary-600 font-medium px-4 py-2 transition-colors">
                  Login
                </Link>
                <Link to={ROUTES.ROLE_SELECTION} className="btn-primary text-sm">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? <HiX className="text-2xl" /> : <HiMenu className="text-2xl" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col gap-3">
              {/* User Info (Mobile) */}
              {isAuthenticated && (
                <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <FiUser className="text-primary-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{user.name}</p>
                    <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                  </div>
                </div>
              )}

              <Link
                to={ROUTES.SEARCH}
                className="text-gray-600 hover:text-primary-600 font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Find Parking
              </Link>

              {isAuthenticated ? (
                <>
                  <Link
                    to={dashboardRoute}
                    className="text-gray-600 hover:text-primary-600 font-medium py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  {user.role === 'host' && (
                    <Link
                      to={ROUTES.HOST_ADD_LISTING}
                      className="text-gray-600 hover:text-primary-600 font-medium py-2"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Add Listing
                    </Link>
                  )}
                  <Link
                    to={ROUTES.PROFILE}
                    className="text-gray-600 hover:text-primary-600 font-medium py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  <hr className="my-2" />
                  <button
                    onClick={handleLogout}
                    className="text-red-600 font-medium py-2 text-left"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to={ROUTES.HOST_DASHBOARD}
                    className="text-gray-600 hover:text-primary-600 font-medium py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    List Your Space
                  </Link>
                  <a
                    href="#how-it-works"
                    className="text-gray-600 hover:text-primary-600 font-medium py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    How It Works
                  </a>
                  <hr className="my-2" />
                  <Link to={ROUTES.LOGIN} className="text-gray-700 font-medium py-2" onClick={() => setIsMenuOpen(false)}>
                    Login
                  </Link>
                  <Link to={ROUTES.ROLE_SELECTION} className="btn-primary text-center text-sm" onClick={() => setIsMenuOpen(false)}>
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
