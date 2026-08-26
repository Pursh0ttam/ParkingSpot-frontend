import { Link, useNavigate } from 'react-router-dom';
import { FaParking } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import { ROUTES } from '../constants/routes';

const RoleSelection = () => {
  const navigate = useNavigate();

  const handleGuestContinue = () => {
    // Store guest mode in localStorage
    localStorage.setItem('parkspot_role', 'guest');
    navigate(ROUTES.SEARCH);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center px-4">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to={ROUTES.HOME} className="inline-flex items-center gap-2">
            <FaParking className="text-primary-600 text-3xl" />
            <span className="text-2xl font-bold text-gray-900">
              Park<span className="text-primary-600">Spot</span>
            </span>
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mt-6">
            How do you want to use ParkSpot?
          </h1>
          <p className="text-gray-500 mt-2">Choose your role to get started</p>
        </div>

        {/* Role Cards */}
        <div className="space-y-4">
          {/* Driver Card */}
          <Link
            to={`${ROUTES.SIGNUP}?role=driver`}
            className="block bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-200 border-2 border-transparent hover:border-primary-300 group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center text-2xl">
                  🚗
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">I need Parking</h3>
                  <p className="text-sm text-gray-500 mt-0.5">
                    Find and book parking spots near your destination
                  </p>
                </div>
              </div>
              <FiArrowRight className="text-gray-400 group-hover:text-primary-600 text-xl transition-colors" />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full">Search nearby spots</span>
              <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full">Book instantly</span>
              <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full">Navigate & park</span>
            </div>
          </Link>

          {/* Host Card */}
          <Link
            to={`${ROUTES.SIGNUP}?role=host`}
            className="block bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-200 border-2 border-transparent hover:border-secondary-300 group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-secondary-100 rounded-xl flex items-center justify-center text-2xl">
                  🏠
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">I have Parking Space</h3>
                  <p className="text-sm text-gray-500 mt-0.5">
                    Earn money by renting out your unused space
                  </p>
                </div>
              </div>
              <FiArrowRight className="text-gray-400 group-hover:text-secondary-600 text-xl transition-colors" />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded-full">List your space</span>
              <span className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded-full">Set your price</span>
              <span className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded-full">Earn passive income</span>
            </div>
          </Link>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <hr className="flex-1 border-gray-200" />
          <span className="text-sm text-gray-400">or</span>
          <hr className="flex-1 border-gray-200" />
        </div>

        {/* Guest Mode */}
        <button
          onClick={handleGuestContinue}
          className="w-full py-3 text-center text-gray-600 font-medium border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all"
        >
          Continue as Guest
          <span className="text-xs text-gray-400 block mt-0.5">Browse spots without signing up</span>
        </button>

        {/* Already have account */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{' '}
          <Link to={ROUTES.LOGIN} className="text-primary-600 font-semibold hover:text-primary-700">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RoleSelection;
