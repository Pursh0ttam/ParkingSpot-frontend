import { FiMapPin } from 'react-icons/fi';
import PlacesAutocomplete from '../common/PlacesAutocomplete';

const StepLocation = ({ formData, handleChange, setFormData, errors }) => {
  const handlePlaceSelect = (place) => {
    if (!place) return;

    const updates = {
      address: place.address || '',
      lat: place.lat,
      lng: place.lng,
    };

    // Auto-fill city and pincode from address components
    if (place.components) {
      const city =
        place.components.locality ||
        place.components.administrative_area_level_2 ||
        '';
      const pincode = place.components.postal_code || '';
      const state = place.components.administrative_area_level_1 || '';

      updates.city = city;
      updates.pincode = pincode;
      if (state) updates.state = state;
    }

    // Update form data with all extracted fields
    if (setFormData) {
      setFormData((prev) => ({ ...prev, ...updates }));
    }
  };

  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;

          // Use Google Geocoding to reverse-geocode
          if (window.google && window.google.maps) {
            const geocoder = new window.google.maps.Geocoder();
            geocoder.geocode(
              { location: { lat: latitude, lng: longitude } },
              (results, status) => {
                if (status === 'OK' && results[0]) {
                  const result = results[0];
                  const components = {};
                  result.address_components.forEach((comp) => {
                    components[comp.types[0]] = comp.long_name;
                  });

                  const updates = {
                    address: result.formatted_address,
                    lat: latitude,
                    lng: longitude,
                    city: components.locality || components.administrative_area_level_2 || '',
                    pincode: components.postal_code || '',
                  };

                  if (setFormData) {
                    setFormData((prev) => ({ ...prev, ...updates }));
                  }
                }
              }
            );
          } else {
            // Fallback without Google Maps
            if (setFormData) {
              setFormData((prev) => ({ ...prev, lat: latitude, lng: longitude }));
            }
            alert('GPS location captured! Enter address manually.');
          }
        },
        () => {
          alert('Unable to get your location. Please enter manually.');
        }
      );
    }
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <FiMapPin className="text-primary-600 text-xl" />
        <h2 className="text-xl font-bold text-gray-900">Location Details</h2>
      </div>

      <div className="space-y-4">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Listing Title
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Safe driveway parking near MG Road"
            className="input-field"
          />
          {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
        </div>

        {/* Address with Google Places Autocomplete */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Address
          </label>
          <PlacesAutocomplete
            value={formData.address}
            onChange={(val) => {
              if (setFormData) {
                setFormData((prev) => ({ ...prev, address: val }));
              }
            }}
            onPlaceSelect={handlePlaceSelect}
            placeholder="Start typing your address..."
            types={['address', 'establishment']}
            inputClassName="text-sm"
          />
          {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
        </div>

        {/* GPS Button */}
        <button
          type="button"
          onClick={handleUseCurrentLocation}
          className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
        >
          <FiMapPin className="text-sm" />
          Use my current location
        </button>

        {/* Landmark */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nearby Landmark <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <input
            type="text"
            name="landmark"
            value={formData.landmark}
            onChange={handleChange}
            placeholder="e.g., Near City Mall, Opposite SBI Bank"
            className="input-field"
          />
        </div>

        {/* City, State & Pincode - Auto-filled from Places API */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="e.g., Bangalore"
              className="input-field"
            />
            {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              placeholder="e.g., Karnataka"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
            <input
              type="text"
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              placeholder="e.g., 560001"
              className="input-field"
            />
            {errors.pincode && <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>}
          </div>
        </div>

        {/* Hidden lat/lng for form submission */}
        {formData.lat && formData.lng && (
          <p className="text-xs text-green-600 flex items-center gap-1">
            ✓ GPS coordinates captured ({formData.lat.toFixed(4)}, {formData.lng.toFixed(4)})
          </p>
        )}
      </div>
    </div>
  );
};

export default StepLocation;
