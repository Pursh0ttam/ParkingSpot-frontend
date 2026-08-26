import { FiClock } from 'react-icons/fi';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const StepAvailability = ({ formData, handleChange, toggleArrayItem, errors }) => {
  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <FiClock className="text-primary-600 text-xl" />
        <h2 className="text-xl font-bold text-gray-900">Set Availability</h2>
      </div>

      <div className="space-y-6">
        {/* Available Days */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Available Days
          </label>
          <div className="flex flex-wrap gap-2">
            {DAYS.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => toggleArrayItem('availableDays', day)}
                className={`w-12 h-12 rounded-full text-sm font-medium transition-all ${
                  formData.availableDays.includes(day)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
          {errors.availableDays && <p className="text-red-500 text-xs mt-1">{errors.availableDays}</p>}

          {/* Quick select buttons */}
          <div className="flex gap-2 mt-3">
            <button
              type="button"
              onClick={() => handleChange({ target: { name: 'availableDays', value: DAYS } })}
              className="text-xs text-primary-600 hover:text-primary-700 font-medium"
            >
              Select All
            </button>
            <span className="text-gray-300">|</span>
            <button
              type="button"
              onClick={() => handleChange({ target: { name: 'availableDays', value: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] } })}
              className="text-xs text-primary-600 hover:text-primary-700 font-medium"
            >
              Weekdays Only
            </button>
            <span className="text-gray-300">|</span>
            <button
              type="button"
              onClick={() => handleChange({ target: { name: 'availableDays', value: ['Sat', 'Sun'] } })}
              className="text-xs text-primary-600 hover:text-primary-700 font-medium"
            >
              Weekends Only
            </button>
          </div>
        </div>

        {/* Time Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Available Hours
          </label>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1">From</label>
              <input
                type="time"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">To</label>
              <input
                type="time"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
                className="input-field"
              />
            </div>
          </div>
        </div>

        {/* 24/7 Option */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              handleChange({ target: { name: 'startTime', value: '00:00' } });
              handleChange({ target: { name: 'endTime', value: '23:59' } });
              handleChange({ target: { name: 'availableDays', value: DAYS } });
            }}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-green-50 text-green-700 border border-green-200 hover:bg-green-100 transition-all"
          >
            ⏰ Set as 24/7 Available
          </button>
        </div>

        {/* Summary */}
        <div className="bg-gray-50 rounded-xl p-4">
          <p className="text-sm text-gray-600">
            <span className="font-medium">Your spot will be available:</span>
            <br />
            📅 {formData.availableDays.length === 7 ? 'Every day' : formData.availableDays.join(', ')}
            <br />
            🕐 {formData.startTime} to {formData.endTime}
          </p>
        </div>
      </div>
    </div>
  );
};

export default StepAvailability;
