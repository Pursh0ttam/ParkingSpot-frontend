import { useState, useCallback } from 'react';
import { GoogleMap, Marker, InfoWindow } from '@react-google-maps/api';
import { FiStar } from 'react-icons/fi';

const containerStyle = {
  width: '100%',
  height: '100%',
};

// Default center on Bangalore
const DEFAULT_CENTER = { lat: 12.9716, lng: 77.5946 };

const MapView = ({ spots, center }) => {
  const [selectedSpot, setSelectedSpot] = useState(null);

  const mapCenter = center
    ? { lat: center.lat, lng: center.lng }
    : spots.length > 0
      ? { lat: spots[0].lat, lng: spots[0].lng }
      : DEFAULT_CENTER;

  const onMapLoad = useCallback((map) => {
    // Fit bounds to show all markers
    if (spots.length > 1) {
      const bounds = new window.google.maps.LatLngBounds();
      spots.forEach((spot) => {
        bounds.extend({ lat: spot.lat, lng: spot.lng });
      });
      map.fitBounds(bounds, { padding: 50 });
    }
  }, [spots]);

  // Check if Google Maps is loaded
  const isGoogleLoaded = typeof window !== 'undefined' && window.google && window.google.maps;

  if (!isGoogleLoaded) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-xl">
        <div className="text-center p-6">
          <p className="text-4xl mb-3">🗺️</p>
          <p className="text-gray-600 font-medium">Google Maps not available</p>
          <p className="text-sm text-gray-500 mt-1">
            Please add your Google Maps API key to .env file
          </p>
        </div>
      </div>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={mapCenter}
      zoom={13}
      onLoad={onMapLoad}
      options={{
        streetViewControl: false,
        mapTypeControl: false,
        fullscreenControl: true,
        zoomControl: true,
      }}
    >
      {spots.map((spot) => (
        <Marker
          key={spot.id}
          position={{ lat: spot.lat, lng: spot.lng }}
          onClick={() => setSelectedSpot(spot)}
          label={{
            text: `₹${spot.price}`,
            color: '#ffffff',
            fontSize: '11px',
            fontWeight: 'bold',
          }}
        />
      ))}

      {selectedSpot && (
        <InfoWindow
          position={{ lat: selectedSpot.lat, lng: selectedSpot.lng }}
          onCloseClick={() => setSelectedSpot(null)}
        >
          <div className="min-w-[200px] max-w-[250px]">
            <img
              src={selectedSpot.image}
              alt={selectedSpot.title}
              className="w-full h-24 object-cover rounded mb-2"
            />
            <h3 className="font-semibold text-sm text-gray-900">{selectedSpot.title}</h3>
            <p className="text-xs text-gray-500 mt-1">{selectedSpot.address}</p>
            <div className="flex items-center justify-between mt-2">
              <span className="font-bold text-blue-600">₹{selectedSpot.price}/hr</span>
              <span className="flex items-center gap-1 text-xs text-gray-600">
                <FiStar className="text-yellow-500" />
                {selectedSpot.rating}
              </span>
            </div>
            <a
              href={`/spot/${selectedSpot.id}`}
              className="block mt-2 text-center bg-blue-600 text-white text-xs py-1.5 rounded font-medium hover:bg-blue-700"
            >
              View Details
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export default MapView;
