import { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { FaParking } from 'react-icons/fa';
import { FiEye, FiEyeOff, FiUser, FiMail, FiPhone, FiLock } from 'react-icons/fi';
import { ROUTES } from '../constants/routes';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { signup } = useAuth();
  const role = searchParams.get('role') || 'driver';

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    // Driver-specific
    vehicleType: '',
    vehicleNumber: '',
    // Host-specific
    address: '',
    spaceType: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = 'Enter valid 10-digit number';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Minimum 6 characters';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';

    if (role === 'driver') {
      if (!formData.vehicleType) newErrors.vehicleType = 'Select vehicle type';
    }

    if (role === 'host') {
      if (!formData.address.trim()) newErrors.address = 'Address is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const user = await signup({
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        role,
      });

      // Redirect to appropriate dashboard
      if (user.role === 'host') {
        navigate(ROUTES.HOST_DASHBOARD);
      } else {
        navigate(ROUTES.DRIVER_DASHBOARD);
      }
    } catch (error) {
      setErrors({ general: error.message || 'Signup failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-6">
          <Link to={ROUTES.HOME} className="inline-flex items-center gap-2">
            <FaParking className="text-primary-600 text-3xl" />
            <span className="text-2xl font-bold text-gray-900">
              Park<span className="text-primary-600">Spot</span>
            </span>
          </Link>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Role Badge */}
          <div className="flex justify-center mb-4">
            <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium ${
              role === 'host'
                ? 'bg-secondary-100 text-secondary-700'
                : 'bg-primary-100 text-primary-700'
            }`}>
              {role === 'host' ? '🏠 Host Account' : '🚗 Driver Account'}
            </span>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 text-center">Create Account</h2>
          <p className="text-gray-500 text-sm text-center mt-1 mb-6">
            {role === 'host' ? 'Start earning from your parking space' : 'Find parking near you'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* General Error */}
            {errors.general && (
              <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg">
                {errors.general}
              </div>
            )}

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <div className="relative">
                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="input-field pl-10"
                />
              </div>
              {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="input-field pl-10"
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <div className="relative">
                <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit phone number"
                  className="input-field pl-10"
                />
              </div>
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>

            {/* Driver-specific: Vehicle Type */}
            {role === 'driver' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Type</label>
                <select
                  name="vehicleType"
                  value={formData.vehicleType}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">Select vehicle type</option>
                  <option value="bike">Bike / Scooter</option>
                  <option value="car">Car</option>
                  <option value="suv">SUV / Large Vehicle</option>
                </select>
                {errors.vehicleType && <p className="text-red-500 text-xs mt-1">{errors.vehicleType}</p>}
              </div>
            )}

            {/* Driver-specific: Vehicle Number (optional) */}
            {role === 'driver' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Vehicle Number <span className="text-gray-400 text-xs">(optional)</span>
                </label>
                <input
                  type="text"
                  name="vehicleNumber"
                  value={formData.vehicleNumber}
                  onChange={handleChange}
                  placeholder="e.g., KA 01 AB 1234"
                  className="input-field"
                />
              </div>
            )}

            {/* Host-specific: Address */}
            {role === 'host' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Your Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Where is your parking space located?"
                  className="input-field"
                />
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
              </div>
            )}

            {/* Host-specific: Space Type */}
            {role === 'host' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Space Type</label>
                <select
                  name="spaceType"
                  value={formData.spaceType}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">Select space type</option>
                  <option value="driveway">Driveway</option>
                  <option value="garage">Garage</option>
                  <option value="open-space">Open Space</option>
                  <option value="covered">Covered Parking</option>
                </select>
              </div>
            )}

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Min. 6 characters"
                  className="input-field pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter password"
                  className="input-field pl-10"
                />
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 rounded-lg font-semibold text-white transition-all ${
                role === 'host'
                  ? 'bg-secondary-500 hover:bg-secondary-600'
                  : 'bg-primary-600 hover:bg-primary-700'
              } ${isLoading ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-5">
            <hr className="flex-1 border-gray-200" />
            <span className="text-xs text-gray-400">OR</span>
            <hr className="flex-1 border-gray-200" />
          </div>

          {/* Switch Role */}
          <p className="text-center text-sm text-gray-500">
            Want to{' '}
            <Link
              to={`${ROUTES.SIGNUP}?role=${role === 'host' ? 'driver' : 'host'}`}
              className="text-primary-600 font-medium hover:text-primary-700"
            >
              sign up as a {role === 'host' ? 'Driver' : 'Host'}
            </Link>
            ?
          </p>

          {/* Login Link */}
          <p className="text-center text-sm text-gray-500 mt-3">
            Already have an account?{' '}
            <Link to={ROUTES.LOGIN} className="text-primary-600 font-semibold hover:text-primary-700">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
