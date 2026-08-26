import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../constants/routes';

/**
 * ProtectedRoute - Wraps routes that require authentication
 * 
 * Props:
 * - children: The component to render if authenticated
 * - allowedRoles: ['driver', 'host'] - restrict to specific roles (optional)
 * 
 * Usage:
 *   <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
 *   <Route path="/host/..." element={<ProtectedRoute allowedRoles={['host']}><HostPage /></ProtectedRoute>} />
 */
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user, isLoading } = useAuth();
  const location = useLocation();

  // Show nothing while checking auth state (avoids flash)
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  // Not logged in → redirect to login
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  // Logged in but wrong role → redirect to their dashboard
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const redirectTo = user.role === 'host' ? ROUTES.HOST_DASHBOARD : ROUTES.DRIVER_DASHBOARD;
    return <Navigate to={redirectTo} replace />;
  }

  return children;
};

export default ProtectedRoute;
