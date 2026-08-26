import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiDollarSign, FiUsers, FiMapPin, FiEdit, FiTrash2, FiEye, FiTrendingUp } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { ROUTES } from '../constants/routes';
import listingService from '../services/listingService';
import bookingService from '../services/bookingService';

const PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=400&h=250&fit=crop';

const HostDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [listings, setListings] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [listingsResult, bookingsResult] = await Promise.all([
          listingService.getMy(),
          bookingService.getHostBookings(),
        ]);

        const listingsData = listingsResult.data?.listings || listingsResult.data || [];
        setListings(listingsData.map((l) => ({
          id: l._id || l.id,
          title: l.title,
          address: l.address,
          price: l.pricePerHour,
          totalBookings: l.totalBookings || 0,
          rating: l.rating || 0,
          status: l.status || 'active',
          image: (l.photos && l.photos[0]) || PLACEHOLDER_IMAGE,
        })));

        const bookingsData = bookingsResult.data?.bookings || bookingsResult.data || [];
        setBookings(bookingsData.map((b) => ({
          id: b._id || b.id,
          driverName: b.user?.name || b.driverName || 'Driver',
          vehicle: b.vehicleNumber || '',
          spot: b.listing?.title || b.spotTitle || '',
          date: b.date,
          time: b.startTime || '',
          duration: b.duration ? `${b.duration} hrs` : `${b.startTime} - ${b.endTime}`,
          amount: b.totalAmount || b.amount || 0,
          status: b.status || 'upcoming',
        })));
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to load dashboard data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleDeleteListing = async (listingId) => {
    try {
      await listingService.delete(listingId);
      setListings((prev) => prev.filter((l) => l.id !== listingId));
      toast.success('Listing deleted successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete listing');
    }
  };

  const totalEarnings = bookings
    .filter((b) => b.status === 'completed')
    .reduce((sum, b) => sum + b.amount, 0);
  const thisMonthBookings = bookings.filter((b) => {
    const bookingDate = new Date(b.date);
    const now = new Date();
    return bookingDate.getMonth() === now.getMonth() && bookingDate.getFullYear() === now.getFullYear();
  });
  const thisMonthEarnings = thisMonthBookings.reduce((sum, b) => sum + b.amount, 0);
  const totalBookingsCount = bookings.length;
  const activeListings = listings.filter((l) => l.status === 'active').length;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Host Dashboard</h1>
            <p className="text-sm text-gray-500">Manage your parking spaces & earnings</p>
          </div>
          <Link to={ROUTES.HOST_ADD_LISTING} className="btn-primary flex items-center gap-2 text-sm">
            <FiPlus /> Add Listing
          </Link>
        </div>

        {/* Tabs */}
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-6 border-b border-gray-200">
            {['overview', 'listings', 'bookings'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-medium capitalize transition-all ${
                  activeTab === tab
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <FiDollarSign className="text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Total Earnings</p>
                    <p className="text-xl font-bold">₹{totalEarnings.toLocaleString()}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <FiTrendingUp className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">This Month</p>
                    <p className="text-xl font-bold">₹{thisMonthEarnings.toLocaleString()}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <FiUsers className="text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Total Bookings</p>
                    <p className="text-xl font-bold">{totalBookingsCount}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <FiMapPin className="text-orange-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Active Listings</p>
                    <p className="text-xl font-bold">{activeListings}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Bookings */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4">Recent Bookings</h3>
              <div className="space-y-3">
                {bookings.length === 0 ? (
                  <p className="text-gray-500 text-sm text-center py-4">No bookings yet</p>
                ) : (
                  bookings.slice(0, 3).map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center text-sm">
                          👤
                        </div>
                        <div>
                          <p className="font-medium text-sm">{booking.driverName}</p>
                          <p className="text-xs text-gray-500">{booking.vehicle} • {booking.duration}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-sm">₹{booking.amount}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          booking.status === 'active' ? 'bg-green-100 text-green-700' :
                          booking.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          {booking.status}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Listings Tab */}
        {activeTab === 'listings' && (
          <div className="space-y-4">
            {listings.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-4xl mb-3">🏠</p>
                <p className="text-lg font-medium text-gray-700">No listings yet</p>
                <p className="text-sm text-gray-500 mt-1">Add your first parking space to start earning</p>
                <Link to={ROUTES.HOST_ADD_LISTING} className="btn-primary mt-4 inline-block">
                  Add Listing
                </Link>
              </div>
            ) : (
              listings.map((listing) => (
                <div key={listing.id} className="bg-white rounded-xl p-4 shadow-sm flex gap-4">
                  <img src={listing.image} alt={listing.title} className="w-28 h-20 rounded-lg object-cover" />
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-sm">{listing.title}</h3>
                        <p className="text-xs text-gray-500 mt-0.5">{listing.address}</p>
                      </div>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                        {listing.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                      <span>₹{listing.price}/hr</span>
                      <span>⭐ {listing.rating}</span>
                      <span>{listing.totalBookings} bookings</span>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button className="text-xs flex items-center gap-1 text-primary-600 hover:text-primary-700">
                        <FiEdit /> Edit
                      </button>
                      <button className="text-xs flex items-center gap-1 text-gray-500 hover:text-gray-700">
                        <FiEye /> View
                      </button>
                      <button
                        onClick={() => handleDeleteListing(listing.id)}
                        className="text-xs flex items-center gap-1 text-red-500 hover:text-red-700"
                      >
                        <FiTrash2 /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {bookings.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-4xl mb-3">📋</p>
                <p className="text-lg font-medium text-gray-700">No bookings yet</p>
                <p className="text-sm text-gray-500 mt-1">Bookings will appear here once drivers book your spots</p>
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Driver</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Spot</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Date</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Amount</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id} className="border-t border-gray-100">
                      <td className="px-4 py-3">
                        <p className="font-medium">{b.driverName}</p>
                        <p className="text-xs text-gray-500">{b.vehicle}</p>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{b.spot}</td>
                      <td className="px-4 py-3 text-gray-600">{b.date}<br/><span className="text-xs">{b.time}</span></td>
                      <td className="px-4 py-3 font-medium">₹{b.amount}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          b.status === 'active' ? 'bg-green-100 text-green-700' :
                          b.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                          'bg-gray-100 text-gray-600'
                        }`}>{b.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default HostDashboard;
