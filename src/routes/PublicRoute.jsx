import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../constants/routes';

/**
 * PublicRoute - Wraps routes that should NOT be accessible when logged in
 * (login, signup, role selection)
 * 
 * If user is already authenticated, redirects to their dashboard.
 * 
 * Usage:
 *   <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
 */
const PublicRoute = ({ children }) => {
  const { isAuthenticated, user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (isAuthenticated) {
    // If user came from a protected page, redirect back there
    const from = location.state?.from?.pathname;
    if (from) {
      return <Navigate to={from} replace />;
    }

    // Otherwise, go to their dashboard
    const redirectTo = user.role === 'host' ? ROUTES.HOST_DASHBOARD : ROUTES.DRIVER_DASHBOARD;
    return <Navigate to={redirectTo} replace />;
  }

  return children;
};

export default PublicRoute;
