import { useState, useRef, useEffect } from 'react';
import { Autocomplete } from '@react-google-maps/api';
import { FiMapPin, FiX } from 'react-icons/fi';

/**
 * Reusable Google Places Autocomplete component
 * 
 * Props:
 * - value: string - current input value
 * - onChange: (value: string) => void - called on text input change
 * - onPlaceSelect: (place: { address, lat, lng, placeId, components }) => void
 * - placeholder: string
 * - className: string - additional classes for the wrapper
 * - inputClassName: string - additional classes for the input
 * - disabled: boolean
 * - country: string - restrict to country (e.g., 'in' for India)
 * - types: string[] - place types to filter (e.g., ['address', 'establishment'])
 */
const PlacesAutocomplete = ({
  value = '',
  onChange,
  onPlaceSelect,
  placeholder = 'Search for a location...',
  className = '',
  inputClassName = '',
  disabled = false,
  country = 'in',
  types = ['geocode', 'establishment'],
}) => {
  const [inputValue, setInputValue] = useState(value);
  const autocompleteRef = useRef(null);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  const onLoad = (autocomplete) => {
    autocompleteRef.current = autocomplete;
  };

  const onPlaceChanged = () => {
    const autocomplete = autocompleteRef.current;
    if (!autocomplete) return;

    const place = autocomplete.getPlace();

    if (!place.geometry) {
      // User pressed enter without selecting a suggestion
      return;
    }

    const lat = place.geometry.location.lat();
    const lng = place.geometry.location.lng();
    const address = place.formatted_address || place.name;
    const placeId = place.place_id;

    // Parse address components
    const components = {};
    if (place.address_components) {
      place.address_components.forEach((component) => {
        const type = component.types[0];
        components[type] = component.long_name;
        components[`${type}_short`] = component.short_name;
      });
    }

    setInputValue(address);
    onChange?.(address);
    onPlaceSelect?.({
      address,
      lat,
      lng,
      placeId,
      components,
      name: place.name,
    });
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setInputValue(val);
    onChange?.(val);
  };

  const handleClear = () => {
    setInputValue('');
    onChange?.('');
    onPlaceSelect?.(null);
  };

  // Options for autocomplete
  const options = {
    componentRestrictions: country ? { country } : undefined,
    types,
    fields: ['formatted_address', 'geometry', 'name', 'place_id', 'address_components'],
  };

  // Check if Google Maps is loaded
  const isGoogleLoaded = typeof window !== 'undefined' && window.google && window.google.maps;

  if (!isGoogleLoaded) {
    // Fallback to a regular input if Google Maps isn't loaded
    return (
      <div className={`relative ${className}`}>
        <div className="relative flex items-center">
          <FiMapPin className="absolute left-3 text-gray-400" />
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            placeholder={placeholder}
            disabled={disabled}
            className={`w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all ${
              disabled ? 'bg-gray-100 cursor-not-allowed' : ''
            } ${inputClassName}`}
          />
          {inputValue && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 text-gray-400 hover:text-gray-600"
              aria-label="Clear location"
            >
              <FiX />
            </button>
          )}
        </div>
        <p className="text-xs text-amber-600 mt-1">
          Google Maps not loaded. Add API key to enable autocomplete.
        </p>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <Autocomplete
        onLoad={onLoad}
        onPlaceChanged={onPlaceChanged}
        options={options}
      >
        <div className="relative flex items-center">
          <FiMapPin className="absolute left-3 text-gray-400 z-10" />
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            placeholder={placeholder}
            disabled={disabled}
            className={`w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all ${
              disabled ? 'bg-gray-100 cursor-not-allowed' : ''
            } ${inputClassName}`}
          />
          {inputValue && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 text-gray-400 hover:text-gray-600 z-10"
              aria-label="Clear location"
            >
              <FiX />
            </button>
          )}
        </div>
      </Autocomplete>
    </div>
  );
};

export default PlacesAutocomplete;
