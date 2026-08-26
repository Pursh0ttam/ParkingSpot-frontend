import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { FiFilter, FiMap, FiList, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';
import SpotCard from '../components/search/SpotCard';
import FilterPanel from '../components/search/FilterPanel';
import MapView from '../components/map/MapView';
import listingService from '../services/listingService';

const PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=400&h=250&fit=crop';

const Search = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [allSpots, setAllSpots] = useState([]);
  const [spots, setSpots] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    vehicleType: searchParams.get('vehicle') || 'all',
    priceRange: [0, 100],
    spaceType: 'all',
    amenities: [],
    sortBy: 'distance',
  });

  const location = searchParams.get('location') || 'Bangalore';
  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');

  // Fetch listings on mount
  useEffect(() => {
    const fetchListings = async () => {
      setIsLoading(true);
      try {
        let result;
        if (lat && lng) {
          result = await listingService.getNearby({
            lat: parseFloat(lat),
            lng: parseFloat(lng),
            vehicleType: filters.vehicleType,
            spaceType: filters.spaceType,
            maxPrice: filters.priceRange[1],
          });
        } else {
          result = await listingService.getAll({
            location,
            vehicleType: filters.vehicleType !== 'all' ? filters.vehicleType : undefined,
            spaceType: filters.spaceType !== 'all' ? filters.spaceType : undefined,
          });
        }

        const listings = result.data?.listings || result.data || [];
        const mapped = listings.map((listing) => ({
          id: listing._id || listing.id,
          title: listing.title,
          address: listing.address,
          price: listing.pricePerHour,
          pricingType: 'hourly',
          rating: listing.rating || 0,
          reviews: listing.reviewCount || 0,
          spaceType: listing.spaceType,
          vehicleTypes: listing.vehicleTypes || [],
          amenities: listing.amenities || [],
          available: listing.status === 'active',
          image: (listing.photos && listing.photos[0]) || PLACEHOLDER_IMAGE,
          lat: listing.lat || listing.location?.coordinates?.[1],
          lng: listing.lng || listing.location?.coordinates?.[0],
        }));

        setAllSpots(mapped);
        setSpots(mapped);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to fetch listings');
        setAllSpots([]);
        setSpots([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchListings();
  }, [lat, lng, location]);

  // Apply filters client-side
  useEffect(() => {
    let filtered = [...allSpots];

    if (filters.vehicleType !== 'all') {
      filtered = filtered.filter((s) => s.vehicleTypes.includes(filters.vehicleType));
    }
    if (filters.spaceType !== 'all') {
      filtered = filtered.filter((s) => s.spaceType === filters.spaceType);
    }
    if (filters.amenities.length > 0) {
      filtered = filtered.filter((s) =>
        filters.amenities.every((a) => s.amenities.includes(a))
      );
    }
    filtered = filtered.filter(
      (s) => s.price >= filters.priceRange[0] && s.price <= filters.priceRange[1]
    );

    // Sort
    if (filters.sortBy === 'price') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    setSpots(filtered);
  }, [filters, allSpots]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading parking spots...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">
              Parking near "{location}"
            </h1>
            <p className="text-sm text-gray-500">{spots.length} spots found</p>
          </div>

          <div className="flex items-center gap-2">
            {/* Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-1 px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50"
            >
              <FiFilter className="text-sm" />
              Filters
            </button>

            {/* View Toggle */}
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-2 text-sm ${viewMode === 'list' ? 'bg-primary-600 text-white' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <FiList />
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`px-3 py-2 text-sm ${viewMode === 'map' ? 'bg-primary-600 text-white' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <FiMap />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <FilterPanel filters={filters} setFilters={setFilters} onClose={() => setShowFilters(false)} />
      )}

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {viewMode === 'list' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {spots.map((spot) => (
              <SpotCard key={spot.id} spot={spot} />
            ))}
            {spots.length === 0 && (
              <div className="col-span-full text-center py-16">
                <p className="text-4xl mb-3">🅿️</p>
                <p className="text-lg font-medium text-gray-700">No spots found</p>
                <p className="text-sm text-gray-500 mt-1">Try changing your filters</p>
              </div>
            )}
          </div>
        ) : (
          <div className="h-[70vh] rounded-xl overflow-hidden shadow-md">
            <MapView spots={spots} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
