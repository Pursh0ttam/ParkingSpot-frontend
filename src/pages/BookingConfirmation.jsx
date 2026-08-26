import { useParams, useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiMapPin, FiClock, FiCalendar, FiNavigation, FiCopy, FiHome, FiList } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { ROUTES } from '../constants/routes';

// Mock booking data (will come from API / route state later)
const MOCK_BOOKING = {
  id: 'BK-2026-0807-4521',
  status: 'confirmed',
  spot: {
    title: 'Safe Driveway near MG Road Metro',
    address: '45, 2nd Cross, MG Road Area, Bangalore - 560001',
    lat: 12.9756,
    lng: 77.6068,
    hostName: 'Rajesh Sharma',
    hostPhone: '+91 98765 43210',
  },
  vehicle: {
    type: 'car',
    name: 'Hyundai i20',
    plateNumber: 'KA 01 AB 1234',
  },
  timing: {
    date: '7 Aug 2026',
    startTime: '10:00 AM',
    endTime: '2:00 PM',
    duration: '4 hours',
  },
  payment: {
    amount: 120,
    method: 'UPI',
    transactionId: 'TXN-9876543210',
    status: 'paid',
  },
};

const BookingConfirmation = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // In production, fetch booking by id from API
  const booking = MOCK_BOOKING;

  const handleCopyBookingId = () => {
    navigator.clipboard.writeText(booking.id);
    toast.success('Booking ID copied!');
  };

  const handleNavigateToSpot = () => {
    const { lat, lng } = booking.spot;
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
      '_blank'
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-lg mx-auto px-4">
        {/* Success Animation */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4 animate-bounce">
            <FiCheckCircle className="text-green-600 text-4xl" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Booking Confirmed!</h1>
          <p className="text-gray-500 mt-2">Your parking spot has been reserved successfully</p>
        </div>

        {/* Booking ID Card */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-4">
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-5 py-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-xs font-medium">BOOKING ID</p>
                <p className="text-white text-lg font-bold font-mono">{booking.id}</p>
              </div>
              <button
                onClick={handleCopyBookingId}
                className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                aria-label="Copy booking ID"
              >
                <FiCopy className="text-white" />
              </button>
            </div>
          </div>

          {/* Booking Details */}
          <div className="p-5 space-y-4">
            {/* Spot Info */}
            <div className="flex gap-3">
              <div className="mt-0.5">
                <FiMapPin className="text-primary-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">{booking.spot.title}</p>
                <p className="text-sm text-gray-500">{booking.spot.address}</p>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Date & Time */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex gap-2">
                <FiCalendar className="text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">Date</p>
                  <p className="text-sm font-medium text-gray-900">{booking.timing.date}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <FiClock className="text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">Time</p>
                  <p className="text-sm font-medium text-gray-900">
                    {booking.timing.startTime} - {booking.timing.endTime}
                  </p>
                </div>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Vehicle */}
            <div className="flex items-center gap-3">
              <span className="text-xl">
                {booking.vehicle.type === 'bike' ? '🏍️' : booking.vehicle.type === 'suv' ? '🚙' : '🚗'}
              </span>
              <div>
                <p className="text-sm font-medium text-gray-900">{booking.vehicle.name}</p>
                <p className="text-xs text-gray-500">{booking.vehicle.plateNumber}</p>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Payment Summary */}
            <div className="bg-green-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Amount Paid</span>
                <span className="text-lg font-bold text-green-700">₹{booking.payment.amount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Via {booking.payment.method}</span>
                <span className="text-xs text-green-600 font-medium px-2 py-0.5 bg-green-100 rounded-full">
                  ✓ {booking.payment.status}
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-2">Transaction: {booking.payment.transactionId}</p>
            </div>
          </div>
        </div>

        {/* Host Contact */}
        <div className="bg-white rounded-2xl shadow-md p-5 mb-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Host Details</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                <FiMapPin className="text-gray-500" />
              </div>
              <div>
                <p className="font-medium text-gray-900 text-sm">{booking.spot.hostName}</p>
                <p className="text-xs text-gray-500">{booking.spot.hostPhone}</p>
              </div>
            </div>
            <a
              href={`tel:${booking.spot.hostPhone.replace(/\s/g, '')}`}
              className="px-3 py-1.5 bg-primary-50 text-primary-600 rounded-lg text-sm font-medium hover:bg-primary-100 transition-colors"
            >
              Call
            </a>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleNavigateToSpot}
            className="w-full btn-primary flex items-center justify-center gap-2 py-3"
          >
            <FiNavigation /> Navigate to Parking Spot
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => navigate(ROUTES.DRIVER_DASHBOARD)}
              className="btn-outline flex items-center justify-center gap-2 py-2.5"
            >
              <FiList className="text-sm" /> My Bookings
            </button>
            <button
              onClick={() => navigate(ROUTES.HOME)}
              className="btn-outline flex items-center justify-center gap-2 py-2.5"
            >
              <FiHome className="text-sm" /> Home
            </button>
          </div>
        </div>

        {/* Info Note */}
        <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
          <p className="text-sm text-blue-800 font-medium mb-1">📋 Important</p>
          <ul className="text-xs text-blue-700 space-y-1">
            <li>• Show your Booking ID to the host when you arrive</li>
            <li>• Please arrive within 15 minutes of your start time</li>
            <li>• Contact the host if you need to extend your booking</li>
            <li>• Cancellations are free up to 1 hour before start time</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;
