import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import { VEHICLE_TYPES } from '../../constants';
import PlacesAutocomplete from '../common/PlacesAutocomplete';

const SearchBar = () => {
  const navigate = useNavigate();
  const [location, setLocation] = useState('');
  const [coordinates, setCoordinates] = useState(null);
  const [vehicleType, setVehicleType] = useState('car');

  const handlePlaceSelect = (place) => {
    if (place) {
      setLocation(place.address);
      setCoordinates({ lat: place.lat, lng: place.lng });
    } else {
      setLocation('');
      setCoordinates(null);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (coordinates) {
      navigate(`/search?lat=${coordinates.lat}&lng=${coordinates.lng}&location=${encodeURIComponent(location)}&vehicle=${vehicleType}`);
    } else if (location.trim()) {
      navigate(`/search?location=${encodeURIComponent(location)}&vehicle=${vehicleType}`);
    }
  };

  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCoordinates({ lat: latitude, lng: longitude });
          setLocation('Current Location');
          navigate(`/search?lat=${latitude}&lng=${longitude}&vehicle=${vehicleType}`);
        },
        () => {
          alert('Unable to get your location. Please enter manually.');
        }
      );
    }
  };

  return (
    <form onSubmit={handleSearch} className="w-full max-w-2xl">
      <div className="bg-white rounded-2xl shadow-xl p-3 md:p-4">
        {/* Location Input with Google Places Autocomplete */}
        <div className="flex items-center gap-3 mb-3">
          <div className="flex-1">
            <PlacesAutocomplete
              value={location}
              onChange={setLocation}
              onPlaceSelect={handlePlaceSelect}
              placeholder="Enter location or landmark..."
              inputClassName="border-0 py-2 text-lg text-gray-900 placeholder-gray-400 focus:ring-0"
              types={['geocode', 'establishment']}
            />
          </div>
          <button
            type="button"
            onClick={handleCurrentLocation}
            className="flex-shrink-0 text-sm text-primary-600 hover:text-primary-700 font-medium whitespace-nowrap"
          >
            Use GPS
          </button>
        </div>

        <hr className="border-gray-100" />

        {/* Vehicle Type & Search Button */}
        <div className="flex items-center justify-between mt-3 gap-3">
          <div className="flex gap-2">
            {VEHICLE_TYPES.map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => setVehicleType(type.id)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  vehicleType === type.id
                    ? 'bg-primary-100 text-primary-700 ring-2 ring-primary-300'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {type.icon} {type.label}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="btn-primary flex items-center gap-2 whitespace-nowrap"
          >
            <FiSearch />
            Search
          </button>
        </div>
      </div>
    </form>
  );
};

export default SearchBar;
