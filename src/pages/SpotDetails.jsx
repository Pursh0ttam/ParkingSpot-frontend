import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiStar, FiMapPin, FiClock, FiShield, FiPhone, FiArrowLeft } from 'react-icons/fi';
import toast from 'react-hot-toast';
import listingService from '../services/listingService';

const PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=400&h=250&fit=crop';

const SpotDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeImage, setActiveImage] = useState(0);
  const [spot, setSpot] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSpot = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const result = await listingService.getById(id);
        const listing = result.data?.listing || result.data || result;

        setSpot({
          id: listing.id,
          title: listing.title,
          address: listing.address,
          landmark: listing.landmark || '',
          price: Number(listing.pricePerHour) || 0,
          pricePerDay: Number(listing.pricePerDay) || null,
          pricingType: 'hourly',
          distance: listing.distance || '',
          rating: Number(listing.rating) || 0,
          reviews: listing.reviewCount || 0,
          spaceType: listing.spaceType || '',
          vehicleTypes: listing.vehicleTypes || [],
          amenities: listing.amenities || [],
          available: listing.status === 'active',
          totalSpots: listing.totalSpots || 1,
          availableSpots: listing.availableSpots ?? listing.totalSpots ?? 1,
          hostName: listing.host?.fullName || listing.host?.full_name || listing.hostName || 'Host',
          hostPhone: listing.host?.phone || listing.hostPhone || '',
          instructions: listing.instructions || listing.description || 'No special instructions.',
          availableDays: Array.isArray(listing.availableDays)
            ? listing.availableDays.join(', ')
            : 'Mon - Sun',
          availableHours: listing.startTime && listing.endTime
            ? `${listing.startTime} - ${listing.endTime}`
            : '6:00 AM - 10:00 PM',
          images: listing.photos && listing.photos.length > 0
            ? listing.photos
            : [PLACEHOLDER_IMAGE],
          lat: listing.lat,
          lng: listing.lng,
        });
      } catch (err) {
        const message = err.response?.data?.message || 'Failed to load listing';
        setError(message);
        toast.error(message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSpot();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading spot details...</p>
        </div>
      </div>
    );
  }

  if (error || !spot) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-3">😕</p>
          <p className="text-lg font-medium text-gray-700">{error || 'Spot not found'}</p>
          <button onClick={() => navigate(-1)} className="mt-4 btn-primary">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-lg">
            <FiArrowLeft />
          </button>
          <h1 className="font-semibold text-gray-900 line-clamp-1">{spot.title}</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Images + Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div>
              <img
                src={spot.images[activeImage]}
                alt={spot.title}
                className="w-full h-64 md:h-80 object-cover rounded-xl"
              />
              <div className="flex gap-2 mt-2">
                {spot.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-20 h-14 rounded-lg overflow-hidden border-2 ${
                      i === activeImage ? 'border-primary-500' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{spot.title}</h2>
                  <div className="flex items-center gap-1 mt-1 text-gray-500 text-sm">
                    <FiMapPin />
                    <span>{spot.address}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                  <FiStar className="text-yellow-500" />
                  <span className="font-bold text-sm">{spot.rating}</span>
                  <span className="text-xs text-gray-500">({spot.reviews})</span>
                </div>
              </div>

              {/* Quick Info */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-gray-500">Type</p>
                  <p className="font-semibold text-sm">{spot.spaceType}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-gray-500">Distance</p>
                  <p className="font-semibold text-sm">{spot.distance || 'N/A'}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-gray-500">Available</p>
                  <p className="font-semibold text-sm">{spot.availableSpots}/{spot.totalSpots} spots</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-gray-500">Hours</p>
                  <p className="font-semibold text-sm">{spot.availableHours}</p>
                </div>
              </div>

              {/* Amenities */}
              <div className="mt-6">
                <h3 className="font-semibold text-gray-900 mb-2">Amenities</h3>
                <div className="flex flex-wrap gap-2">
                  {spot.amenities.map((a, i) => (
                    <span key={i} className="px-3 py-1 bg-green-50 text-green-700 text-xs rounded-full font-medium">
                      ✓ {a}
                    </span>
                  ))}
                </div>
              </div>

              {/* Instructions */}
              <div className="mt-6">
                <h3 className="font-semibold text-gray-900 mb-2">Parking Instructions</h3>
                <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">{spot.instructions}</p>
              </div>

              {/* Host Info */}
              <div className="mt-6 flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-lg">
                    👤
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{spot.hostName}</p>
                    <p className="text-xs text-gray-500">Host</p>
                  </div>
                </div>
                {spot.hostPhone && (
                  <a href={`tel:${spot.hostPhone}`} className="flex items-center gap-1 text-primary-600 text-sm font-medium">
                    <FiPhone /> Contact
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right: Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-20">
              <div className="text-center mb-4">
                <p className="text-3xl font-bold text-gray-900">₹{spot.price}<span className="text-base font-normal text-gray-500">/hr</span></p>
                {spot.pricePerDay && <p className="text-sm text-gray-500">₹{spot.pricePerDay}/day</p>}
              </div>

              <div className="flex items-center gap-2 justify-center mb-4">
                <FiShield className="text-green-500" />
                <span className="text-xs text-green-600 font-medium">Verified & Secure Spot</span>
              </div>

              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Availability</span>
                  <span className="font-medium text-green-600">
                    {spot.available ? `${spot.availableSpots} spot${spot.availableSpots > 1 ? 's' : ''} left` : 'Full'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Days</span>
                  <span className="font-medium">{spot.availableDays}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Vehicles</span>
                  <span>
                    {spot.vehicleTypes.includes('bike') && '🏍️ '}
                    {spot.vehicleTypes.includes('car') && '🚗 '}
                    {spot.vehicleTypes.includes('suv') && '🚙'}
                  </span>
                </div>
              </div>

              <button
                onClick={() => navigate(`/booking/${spot.id}`)}
                disabled={!spot.available}
                className={`w-full py-3 rounded-lg font-semibold text-white transition-all ${
                  spot.available
                    ? 'bg-primary-600 hover:bg-primary-700'
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                {spot.available ? 'Book Now' : 'Not Available'}
              </button>

              <p className="text-xs text-gray-400 text-center mt-3">
                Free cancellation up to 30 min before
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpotDetails;
