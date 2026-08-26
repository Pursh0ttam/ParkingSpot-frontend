import { Link } from 'react-router-dom';
import { FiStar, FiMapPin, FiClock } from 'react-icons/fi';

const SpotCard = ({ spot }) => {
  return (
    <Link to={`/spot/${spot.id}`} className="block">
      <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100">
        {/* Image */}
        <div className="relative h-44">
          <img
            src={spot.image}
            alt={spot.title}
            className="w-full h-full object-cover"
          />
          {!spot.available && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                FULLY BOOKED
              </span>
            </div>
          )}
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
            <span className="text-sm font-bold text-primary-700">₹{spot.price}/hr</span>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 text-sm line-clamp-1">{spot.title}</h3>
          
          <div className="flex items-center gap-1 mt-1.5 text-gray-500 text-xs">
            <FiMapPin className="text-xs" />
            <span className="line-clamp-1">{spot.address}</span>
          </div>

          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-3 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <FiStar className="text-yellow-500" />
                <span className="font-medium text-gray-700">{spot.rating}</span>
                <span>({spot.reviews})</span>
              </span>
              <span className="flex items-center gap-1">
                <FiClock />
                {spot.distance}
              </span>
            </div>

            {/* Vehicle type badges */}
            <div className="flex gap-1">
              {spot.vehicleTypes.includes('bike') && <span className="text-xs">🏍️</span>}
              {spot.vehicleTypes.includes('car') && <span className="text-xs">🚗</span>}
              {spot.vehicleTypes.includes('suv') && <span className="text-xs">🚙</span>}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default SpotCard;
