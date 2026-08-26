import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* For Drivers */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need Parking?
            </h2>
            <p className="text-lg text-gray-200 mb-6">
              Find and book affordable parking near your destination in seconds. 
              No more wasting time searching for spots.
            </p>
            <Link to={ROUTES.SEARCH} className="inline-block bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all">
              Find Parking Now
            </Link>
          </div>

          {/* For Hosts */}
          <div className="text-center md:text-left bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Have Extra Space?
            </h2>
            <p className="text-lg text-gray-200 mb-6">
              List your unused driveway or parking area and start earning. 
              Set your own prices and schedule.
            </p>
            <Link to={ROUTES.HOST_ADD_LISTING} className="inline-block bg-secondary-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-secondary-600 transition-all">
              Start Earning Today
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
