import { FiDollarSign } from 'react-icons/fi';

const StepPricing = ({ formData, handleChange, errors }) => {
  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <FiDollarSign className="text-primary-600 text-xl" />
        <h2 className="text-xl font-bold text-gray-900">Set Your Pricing</h2>
      </div>

      <div className="space-y-6">
        {/* Pricing Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Pricing Model</label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'hourly', label: 'Per Hour', desc: 'Best for short visits' },
              { id: 'daily', label: 'Per Day', desc: 'Best for full-day parking' },
              { id: 'monthly', label: 'Per Month', desc: 'Best for regular parkers' },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => handleChange({ target: { name: 'pricingType', value: option.id } })}
                className={`p-3 rounded-xl border-2 text-center transition-all ${
                  formData.pricingType === option.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <p className="font-semibold text-sm text-gray-900">{option.label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{option.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Price Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Price (₹) {formData.pricingType === 'hourly' ? 'per hour' : formData.pricingType === 'daily' ? 'per day' : 'per month'}
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">₹</span>
            {formData.pricingType === 'hourly' && (
              <input
                type="number"
                name="pricePerHour"
                value={formData.pricePerHour}
                onChange={handleChange}
                placeholder="e.g., 30"
                className="input-field pl-8"
                min="0"
              />
            )}
            {formData.pricingType === 'daily' && (
              <input
                type="number"
                name="pricePerDay"
                value={formData.pricePerDay}
                onChange={handleChange}
                placeholder="e.g., 200"
                className="input-field pl-8"
                min="0"
              />
            )}
            {formData.pricingType === 'monthly' && (
              <input
                type="number"
                name="pricePerMonth"
                value={formData.pricePerMonth}
                onChange={handleChange}
                placeholder="e.g., 3000"
                className="input-field pl-8"
                min="0"
              />
            )}
          </div>
          {errors.pricePerHour && <p className="text-red-500 text-xs mt-1">{errors.pricePerHour}</p>}
          {errors.pricePerDay && <p className="text-red-500 text-xs mt-1">{errors.pricePerDay}</p>}
          {errors.pricePerMonth && <p className="text-red-500 text-xs mt-1">{errors.pricePerMonth}</p>}
        </div>

        {/* Suggested Pricing */}
        <div className="bg-blue-50 rounded-xl p-4">
          <p className="text-sm font-medium text-blue-800 mb-2">💡 Suggested Pricing</p>
          <div className="grid grid-cols-3 gap-3 text-center text-xs">
            <div className="bg-white rounded-lg p-2">
              <p className="font-bold text-gray-900">₹20-50</p>
              <p className="text-gray-500">per hour</p>
            </div>
            <div className="bg-white rounded-lg p-2">
              <p className="font-bold text-gray-900">₹150-300</p>
              <p className="text-gray-500">per day</p>
            </div>
            <div className="bg-white rounded-lg p-2">
              <p className="font-bold text-gray-900">₹2000-5000</p>
              <p className="text-gray-500">per month</p>
            </div>
          </div>
        </div>

        {/* Earning Estimate */}
        <div className="bg-green-50 rounded-xl p-4">
          <p className="text-sm font-medium text-green-800">
            📈 Estimated Earning: <span className="text-lg font-bold">
              ₹{formData.pricingType === 'hourly'
                ? (Number(formData.pricePerHour || 30) * 6 * 25).toLocaleString()
                : formData.pricingType === 'daily'
                ? (Number(formData.pricePerDay || 200) * 25).toLocaleString()
                : Number(formData.pricePerMonth || 3000).toLocaleString()
              }/month
            </span>
          </p>
          <p className="text-xs text-green-600 mt-1">
            Based on average utilization of your space
          </p>
        </div>
      </div>
    </div>
  );
};

export default StepPricing;
