import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiClock, FiMapPin, FiNavigation } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { ROUTES } from '../constants/routes';
import bookingService from '../services/bookingService';

const PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=400&h=250&fit=crop';

const DriverDashboard = () => {
  const [activeTab, setActiveTab] = useState('active');
  const [activeBooking, setActiveBooking] = useState(null);
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      setIsLoading(true);
      try {
        const result = await bookingService.getMy();
        const bookingsData = result.data?.bookings || result.data || [];

        // Find active booking (status: 'active' or 'confirmed')
        const active = bookingsData.find(
          (b) => b.status === 'active' || b.status === 'confirmed'
        );

        if (active) {
          setActiveBooking({
            id: active._id || active.id,
            spotTitle: active.listing?.title || active.spotTitle || 'Parking Spot',
            address: active.listing?.address || active.address || '',
            date: active.date,
            startTime: active.startTime || '',
            endTime: active.endTime || '',
            duration: active.duration ? `${active.duration} hrs` : `${active.startTime} - ${active.endTime}`,
            amount: active.totalAmount || active.amount || 0,
            status: active.status,
            hostName: active.listing?.host?.name || active.hostName || 'Host',
            hostPhone: active.listing?.host?.phone || active.hostPhone || '',
            vehicleNumber: active.vehicleNumber || '',
            image: (active.listing?.photos && active.listing.photos[0]) || PLACEHOLDER_IMAGE,
          });
        } else {
          setActiveBooking(null);
        }

        // History (completed + cancelled)
        const pastBookings = bookingsData
          .filter((b) => b.status === 'completed' || b.status === 'cancelled')
          .map((b) => ({
            id: b._id || b.id,
            spotTitle: b.listing?.title || b.spotTitle || 'Parking Spot',
            date: b.date,
            duration: b.duration ? `${b.duration} hrs` : `${b.startTime} - ${b.endTime}`,
            amount: b.totalAmount || b.amount || 0,
            status: b.status,
            rating: b.rating || null,
          }));

        setHistory(pastBookings);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to load bookings');
      } finally {
        setIsLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const handleCancelBooking = async (bookingId) => {
    try {
      await bookingService.cancel(bookingId);
      toast.success('Booking cancelled successfully');
      // Remove from active and add to history
      setActiveBooking(null);
      setHistory((prev) => [
        { ...prev, id: bookingId, status: 'cancelled' },
        ...prev,
      ]);
      // Refetch to get clean data
      const result = await bookingService.getMy();
      const bookingsData = result.data?.bookings || result.data || [];
      const pastBookings = bookingsData
        .filter((b) => b.status === 'completed' || b.status === 'cancelled')
        .map((b) => ({
          id: b._id || b.id,
          spotTitle: b.listing?.title || b.spotTitle || 'Parking Spot',
          date: b.date,
          duration: b.duration ? `${b.duration} hrs` : `${b.startTime} - ${b.endTime}`,
          amount: b.totalAmount || b.amount || 0,
          status: b.status,
          rating: b.rating || null,
        }));
      setHistory(pastBookings);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel booking');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">My Bookings</h1>
            <p className="text-sm text-gray-500">Track your parking bookings</p>
          </div>
          <Link to={ROUTES.SEARCH} className="btn-primary flex items-center gap-2 text-sm">
            <FiSearch /> Find Parking
          </Link>
        </div>

        {/* Tabs */}
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex gap-6 border-b border-gray-200">
            {['active', 'history'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-medium capitalize transition-all ${
                  activeTab === tab
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab === 'active' ? 'Active Booking' : 'History'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Active Tab */}
        {activeTab === 'active' && (
          <div>
            {activeBooking ? (
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                {/* Image */}
                <img src={activeBooking.image} alt="" className="w-full h-40 object-cover" />

                {/* Status Badge */}
                <div className="px-6 pt-4">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    Currently Parked
                  </span>
                </div>

                {/* Details */}
                <div className="p-6 space-y-4">
                  <h2 className="text-lg font-bold text-gray-900">{activeBooking.spotTitle}</h2>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <FiMapPin /> {activeBooking.address}
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">Date</p>
                      <p className="font-semibold text-sm">{activeBooking.date}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">Time</p>
                      <p className="font-semibold text-sm">{activeBooking.startTime} - {activeBooking.endTime}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">Duration</p>
                      <p className="font-semibold text-sm">{activeBooking.duration}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">Amount</p>
                      <p className="font-semibold text-sm text-primary-600">₹{activeBooking.amount}</p>
                    </div>
                  </div>

                  {/* Host Info */}
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">👤</span>
                      <div>
                        <p className="font-medium text-sm">{activeBooking.hostName}</p>
                        <p className="text-xs text-gray-500">Host</p>
                      </div>
                    </div>
                    {activeBooking.hostPhone && (
                      <a href={`tel:${activeBooking.hostPhone}`} className="text-sm text-primary-600 font-medium">
                        Call Host
                      </a>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button className="flex-1 btn-primary flex items-center justify-center gap-2 text-sm">
                      <FiNavigation /> Get Directions
                    </button>
                    <button
                      onClick={() => handleCancelBooking(activeBooking.id)}
                      className="flex-1 btn-outline text-sm text-red-600 border-red-300 hover:bg-red-50 hover:text-red-700"
                    >
                      End Parking
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-4xl mb-3">🅿️</p>
                <p className="text-lg font-medium text-gray-700">No active booking</p>
                <p className="text-sm text-gray-500 mt-1">Find and book a parking spot nearby</p>
                <Link to={ROUTES.SEARCH} className="btn-primary mt-4 inline-block">
                  Find Parking
                </Link>
              </div>
            )}
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div className="space-y-3">
            {history.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-4xl mb-3">📋</p>
                <p className="text-lg font-medium text-gray-700">No booking history</p>
                <p className="text-sm text-gray-500 mt-1">Your past bookings will appear here</p>
              </div>
            ) : (
              history.map((booking) => (
                <div key={booking.id} className="bg-white rounded-xl p-4 shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      booking.status === 'completed' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {booking.status === 'completed' ? '✓' : '✗'}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{booking.spotTitle}</p>
                      <p className="text-xs text-gray-500">
                        {booking.date} • {booking.duration}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm">₹{booking.amount}</p>
                    <span className={`text-xs ${
                      booking.status === 'completed' ? 'text-green-600' : 'text-red-500'
                    }`}>
                      {booking.status}
                    </span>
                    {booking.rating && (
                      <p className="text-xs text-yellow-500 mt-0.5">{'⭐'.repeat(booking.rating)}</p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DriverDashboard;
