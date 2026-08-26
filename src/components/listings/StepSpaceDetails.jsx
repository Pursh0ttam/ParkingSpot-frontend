import { FiGrid } from 'react-icons/fi';
import { VEHICLE_TYPES } from '../../constants';

const SPACE_TYPES = [
  { id: 'driveway', label: 'Driveway', icon: '🚗' },
  { id: 'garage', label: 'Garage', icon: '🏠' },
  { id: 'open-space', label: 'Open Space', icon: '🌳' },
  { id: 'covered', label: 'Covered Parking', icon: '🏢' },
];

const AMENITIES = [
  { id: 'cctv', label: 'CCTV Camera' },
  { id: 'covered', label: 'Covered/Shade' },
  { id: 'security', label: 'Security Guard' },
  { id: 'ev-charging', label: 'EV Charging' },
  { id: 'well-lit', label: 'Well Lit' },
  { id: 'gated', label: 'Gated Entry' },
];

const StepSpaceDetails = ({ formData, handleChange, toggleArrayItem, errors }) => {
  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <FiGrid className="text-primary-600 text-xl" />
        <h2 className="text-xl font-bold text-gray-900">Space Details</h2>
      </div>

      <div className="space-y-6">
        {/* Space Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Type of Space</label>
          <div className="grid grid-cols-2 gap-3">
            {SPACE_TYPES.map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => handleChange({ target: { name: 'spaceType', value: type.id } })}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  formData.spaceType === type.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <span className="text-2xl">{type.icon}</span>
                <p className="font-medium text-gray-900 mt-1">{type.label}</p>
              </button>
            ))}
          </div>
          {errors.spaceType && <p className="text-red-500 text-xs mt-1">{errors.spaceType}</p>}
        </div>

        {/* Vehicle Types Accepted */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Vehicle Types Accepted
          </label>
          <div className="flex flex-wrap gap-3">
            {VEHICLE_TYPES.map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => toggleArrayItem('vehicleTypes', type.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  formData.vehicleTypes.includes(type.id)
                    ? 'bg-primary-100 text-primary-700 ring-2 ring-primary-300'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {type.icon} {type.label}
              </button>
            ))}
          </div>
          {errors.vehicleTypes && <p className="text-red-500 text-xs mt-1">{errors.vehicleTypes}</p>}
        </div>

        {/* Total Spots */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Number of Parking Spots
          </label>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleChange({ target: { name: 'totalSpots', value: Math.max(1, formData.totalSpots - 1) } })}
              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-lg font-bold"
            >
              -
            </button>
            <span className="text-2xl font-bold text-gray-900 w-8 text-center">
              {formData.totalSpots}
            </span>
            <button
              type="button"
              onClick={() => handleChange({ target: { name: 'totalSpots', value: formData.totalSpots + 1 } })}
              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-lg font-bold"
            >
              +
            </button>
          </div>
        </div>

        {/* Amenities */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amenities <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            {AMENITIES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleArrayItem('amenities', item.id)}
                className={`px-3 py-2 rounded-lg text-sm text-left transition-all ${
                  formData.amenities.includes(item.id)
                    ? 'bg-secondary-50 text-secondary-700 border border-secondary-300'
                    : 'bg-gray-50 text-gray-600 border border-gray-200 hover:border-gray-300'
                }`}
              >
                {formData.amenities.includes(item.id) ? '✓ ' : ''}{item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Special Instructions */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Special Instructions <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <textarea
            name="instructions"
            value={formData.instructions}
            onChange={handleChange}
            placeholder="e.g., Ring the bell on arrival, park behind the white car..."
            rows={3}
            className="input-field resize-none"
          />
        </div>
      </div>
    </div>
  );
};

export default StepSpaceDetails;
