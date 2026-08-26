import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiClock, FiMapPin, FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';
import listingService from '../services/listingService';
import bookingService from '../services/bookingService';

const PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=400&h=250&fit=crop';

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: select duration, 2: confirm, 3: success
  const [isProcessing, setIsProcessing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [spot, setSpot] = useState(null);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [bookingResult, setBookingResult] = useState(null);

  const [bookingData, setBookingData] = useState({
    date: new Date().toISOString().split('T')[0],
    startTime: '',
    duration: 2, // hours
    vehicleNumber: '',
    vehicleType: 'car',
  });

  // Fetch listing details on mount
  useEffect(() => {
    const fetchListing = async () => {
      setIsLoading(true);
      try {
        const result = await listingService.getById(id);
        const listing = result.data?.listing || result.data || result;
        setSpot({
          id: listing.id,
          title: listing.title,
          address: listing.address,
          price: Number(listing.pricePerHour) || 0,
          image: (listing.photos && listing.photos[0]) || PLACEHOLDER_IMAGE,
        });
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to load listing');
        navigate(-1);
      } finally {
        setIsLoading(false);
      }
    };

    fetchListing();
  }, [id, navigate]);

  // Check availability when date changes
  useEffect(() => {
    const checkAvailability = async () => {
      if (!bookingData.date || !id) return;
      try {
        const result = await bookingService.checkAvailability(id, bookingData.date);
        setBookedSlots(result.data?.bookedSlots || result.data || []);
      } catch (error) {
        // Silently fail - availability check is optional
        setBookedSlots([]);
      }
    };

    checkAvailability();
  }, [bookingData.date, id]);

  const totalPrice = spot ? spot.price * bookingData.duration : 0;
  const serviceFee = Math.round(totalPrice * 0.1);
  const grandTotal = totalPrice + serviceFee;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingData((prev) => ({ ...prev, [name]: value }));
  };

  const handleConfirm = async () => {
    setIsProcessing(true);
    try {
      // Calculate endTime from startTime + duration
      const [hours, minutes] = bookingData.startTime.split(':').map(Number);
      const endHours = hours + bookingData.duration;
      const endTime = `${String(endHours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;

      const result = await bookingService.create({
        listingId: id,
        date: bookingData.date,
        startTime: bookingData.startTime,
        endTime,
        vehicleType: bookingData.vehicleType,
        vehicleNumber: bookingData.vehicleNumber,
      });

      setBookingResult(result.data);
      toast.success('Booking confirmed!');
      setStep(3);
    } catch (error) {
      const message = error.response?.data?.message || 'Booking failed. Please try again.';
      toast.error(message);
    } finally {
      setIsProcessing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (!spot) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-3">😕</p>
          <p className="text-lg font-medium text-gray-700">Spot not found</p>
          <button onClick={() => navigate(-1)} className="mt-4 btn-primary">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => step === 1 ? navigate(-1) : setStep(step - 1)} className="p-2 hover:bg-gray-100 rounded-lg">
            <FiArrowLeft />
          </button>
          <h1 className="font-semibold text-gray-900">
            {step === 1 ? 'Select Duration' : step === 2 ? 'Confirm Booking' : 'Booking Confirmed'}
          </h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Step 1: Select Duration */}
        {step === 1 && (
          <div className="space-y-6">
            {/* Spot Summary */}
            <div className="bg-white rounded-xl p-4 shadow-sm flex gap-4">
              <img src={spot.image} alt={spot.title} className="w-24 h-20 rounded-lg object-cover" />
              <div>
                <h3 className="font-semibold text-sm text-gray-900">{spot.title}</h3>
                <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                  <FiMapPin /> {spot.address}
                </p>
                <p className="text-primary-600 font-bold mt-1">₹{spot.price}/hr</p>
              </div>
            </div>

            {/* Date & Time */}
            <div className="bg-white rounded-xl p-6 shadow-sm space-y-4">
              <h3 className="font-semibold text-gray-900">When do you want to park?</h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input
                  type="date"
                  name="date"
                  value={bookingData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                <input
                  type="time"
                  name="startTime"
                  value={bookingData.startTime}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duration: <span className="text-primary-600 font-bold">{bookingData.duration} hours</span>
                </label>
                <div className="flex gap-2 flex-wrap">
                  {[1, 2, 3, 4, 6, 8, 12, 24].map((hrs) => (
                    <button
                      key={hrs}
                      type="button"
                      onClick={() => setBookingData((prev) => ({ ...prev, duration: hrs }))}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        bookingData.duration === hrs
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {hrs}h
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Vehicle Details */}
            <div className="bg-white rounded-xl p-6 shadow-sm space-y-4">
              <h3 className="font-semibold text-gray-900">Vehicle Details</h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Type</label>
                <select
                  name="vehicleType"
                  value={bookingData.vehicleType}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="bike">🏍️ Bike / Scooter</option>
                  <option value="car">🚗 Car</option>
                  <option value="suv">🚙 SUV</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Number</label>
                <input
                  type="text"
                  name="vehicleNumber"
                  value={bookingData.vehicleNumber}
                  onChange={handleChange}
                  placeholder="e.g., KA 01 AB 1234"
                  className="input-field"
                />
              </div>
            </div>

            {/* Price Summary */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-3">Price Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">₹{spot.price} × {bookingData.duration} hours</span>
                  <span>₹{totalPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Service fee (10%)</span>
                  <span>₹{serviceFee}</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span className="text-primary-600">₹{grandTotal}</span>
                </div>
              </div>
            </div>

            <button onClick={() => setStep(2)} className="w-full btn-primary">
              Continue to Payment
            </button>
          </div>
        )}

        {/* Step 2: Confirm */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4">Booking Summary</h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Spot</span>
                  <span className="font-medium">{spot.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Date</span>
                  <span className="font-medium">{bookingData.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Time</span>
                  <span className="font-medium">{bookingData.startTime || 'Not set'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Duration</span>
                  <span className="font-medium">{bookingData.duration} hours</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Vehicle</span>
                  <span className="font-medium">{bookingData.vehicleNumber || 'Not provided'}</span>
                </div>
                <hr />
                <div className="flex justify-between font-bold text-base">
                  <span>Total Amount</span>
                  <span className="text-primary-600">₹{grandTotal}</span>
                </div>
              </div>
            </div>

            {/* Payment Method (placeholder) */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-3">Payment Method</h3>
              <div className="space-y-2">
                {['UPI (GPay, PhonePe, Paytm)', 'Debit/Credit Card', 'Net Banking', 'Pay at Spot (Cash)'].map((method, i) => (
                  <label key={i} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-primary-300">
                    <input type="radio" name="paymentMethod" defaultChecked={i === 0} className="text-primary-600" />
                    <span className="text-sm">{method}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={handleConfirm}
              disabled={isProcessing}
              className={`w-full btn-primary ${isProcessing ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              {isProcessing ? 'Processing Payment...' : `Pay ₹${grandTotal} & Confirm`}
            </button>
          </div>
        )}

        {/* Step 3: Success */}
        {step === 3 && (
          <div className="bg-white rounded-xl p-8 shadow-sm text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiCheck className="text-3xl text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed! 🎉</h2>
            <p className="text-gray-500 mb-6">Your parking spot has been reserved.</p>

            <div className="bg-gray-50 rounded-xl p-4 text-left space-y-2 text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-gray-500">Booking ID</span>
                <span className="font-mono font-medium">#{bookingResult?._id?.slice(-6) || bookingResult?.id?.slice(-6) || Date.now().toString().slice(-6)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Spot</span>
                <span className="font-medium">{spot.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Date & Time</span>
                <span className="font-medium">{bookingData.date} at {bookingData.startTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Duration</span>
                <span className="font-medium">{bookingData.duration} hours</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Amount Paid</span>
                <span className="font-bold text-green-600">₹{grandTotal}</span>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => navigate('/dashboard/driver')}
                className="w-full btn-primary"
              >
                Go to My Bookings
              </button>
              <button
                onClick={() => navigate('/')}
                className="w-full btn-outline"
              >
                Back to Home
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Booking;
