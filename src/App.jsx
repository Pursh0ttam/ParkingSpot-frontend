import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import RoleSelection from './pages/RoleSelection';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AddListing from './pages/AddListing';
import Search from './pages/Search';
import SpotDetails from './pages/SpotDetails';
import Booking from './pages/Booking';
import HostDashboard from './pages/HostDashboard';
import DriverDashboard from './pages/DriverDashboard';
import Payment from './pages/Payment';
import Profile from './pages/Profile';
import BookingConfirmation from './pages/BookingConfirmation';
import ProtectedRoute from './routes/ProtectedRoute';
import PublicRoute from './routes/PublicRoute';
import { ROUTES } from './constants/routes';

function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Routes>
        {/* ===== Pages WITH Navbar & Footer ===== */}
        <Route element={<Layout />}>
          {/* Public pages */}
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path={ROUTES.SEARCH} element={<Search />} />
          <Route path={ROUTES.SPOT_DETAILS} element={<SpotDetails />} />

          {/* Protected - any logged-in user */}
          <Route path={ROUTES.BOOKING} element={<ProtectedRoute><Booking /></ProtectedRoute>} />
          <Route path={ROUTES.PAYMENT} element={<ProtectedRoute><Payment /></ProtectedRoute>} />
          <Route path={ROUTES.BOOKING_CONFIRMATION} element={<ProtectedRoute><BookingConfirmation /></ProtectedRoute>} />
          <Route path={ROUTES.PROFILE} element={<ProtectedRoute><Profile /></ProtectedRoute>} />

          {/* Host pages */}
          <Route path={ROUTES.HOST_DASHBOARD} element={<ProtectedRoute allowedRoles={['host']}><HostDashboard /></ProtectedRoute>} />
          <Route path={ROUTES.HOST_ADD_LISTING} element={<ProtectedRoute allowedRoles={['host']}><AddListing /></ProtectedRoute>} />

          {/* Driver pages */}
          <Route path={ROUTES.DRIVER_DASHBOARD} element={<ProtectedRoute allowedRoles={['driver']}><DriverDashboard /></ProtectedRoute>} />
        </Route>

        {/* ===== Pages WITHOUT Navbar & Footer (full-screen auth pages) ===== */}
        <Route path={ROUTES.ROLE_SELECTION} element={<PublicRoute><RoleSelection /></PublicRoute>} />
        <Route path={ROUTES.LOGIN} element={<PublicRoute><Login /></PublicRoute>} />
        <Route path={ROUTES.SIGNUP} element={<PublicRoute><Signup /></PublicRoute>} />
      </Routes>
    </>
  );
}

export default App;
