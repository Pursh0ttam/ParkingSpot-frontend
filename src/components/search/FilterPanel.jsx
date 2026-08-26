import { FiX } from 'react-icons/fi';
import { VEHICLE_TYPES } from '../../constants';

const SPACE_OPTIONS = [
  { id: 'all', label: 'All Types' },
  { id: 'driveway', label: 'Driveway' },
  { id: 'garage', label: 'Garage' },
  { id: 'open-space', label: 'Open Space' },
  { id: 'covered', label: 'Covered' },
];

const SORT_OPTIONS = [
  { id: 'distance', label: 'Nearest First' },
  { id: 'price', label: 'Lowest Price' },
  { id: 'rating', label: 'Highest Rated' },
];

const FilterPanel = ({ filters, setFilters, onClose }) => {
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-900">Filters</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded" aria-label="Close filters">
            <FiX />
          </button>
        </div>

        <div className="flex flex-wrap gap-6">
          {/* Vehicle Type */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Vehicle</label>
            <div className="flex gap-2">
              <button
                onClick={() => handleFilterChange('vehicleType', 'all')}
                className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                  filters.vehicleType === 'all' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'
                }`}
              >
                All
              </button>
              {VEHICLE_TYPES.map((type) => (
                <button
                  key={type.id}
                  onClick={() => handleFilterChange('vehicleType', type.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                    filters.vehicleType === type.id ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {type.icon} {type.label}
                </button>
              ))}
            </div>
          </div>

          {/* Space Type */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Space Type</label>
            <select
              value={filters.spaceType}
              onChange={(e) => handleFilterChange('spaceType', e.target.value)}
              className="text-sm border border-gray-300 rounded-lg px-3 py-1.5"
            >
              {SPACE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Sort By</label>
            <select
              value={filters.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              className="text-sm border border-gray-300 rounded-lg px-3 py-1.5"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Max Price: ₹{filters.priceRange[1]}/hr
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={filters.priceRange[1]}
              onChange={(e) => handleFilterChange('priceRange', [0, Number(e.target.value)])}
              className="w-32"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
