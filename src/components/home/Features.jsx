import { FiDollarSign, FiShield, FiClock, FiMapPin, FiStar, FiSmartphone } from 'react-icons/fi';

const driverFeatures = [
  { icon: FiMapPin, title: 'Nearby Spots', desc: 'Find parking within walking distance of your destination' },
  { icon: FiClock, title: 'Save Time', desc: 'No more circling streets. Book in advance and park instantly' },
  { icon: FiDollarSign, title: 'Affordable', desc: 'Prices starting from ₹20/hr — cheaper than commercial parking' },
];

const hostFeatures = [
  { icon: FiDollarSign, title: 'Earn Money', desc: 'Turn your empty driveway into a passive income source' },
  { icon: FiShield, title: 'Safe & Secure', desc: 'Verified drivers, insurance coverage, and secure payments' },
  { icon: FiSmartphone, title: 'Easy Management', desc: 'Set your own schedule, pricing, and availability from your phone' },
];

const Features = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="section-title">Why Choose ParkSpot?</h2>
          <p className="section-subtitle mt-3">
            Benefits for both drivers looking for parking and homeowners with extra space
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* For Drivers */}
          <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-2xl p-8">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-2xl">🚗</span>
              <h3 className="text-xl font-bold text-gray-900">For Drivers</h3>
            </div>
            <div className="space-y-5">
              {driverFeatures.map((feature, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="p-2 bg-white rounded-lg shadow-sm">
                    <feature.icon className="text-primary-600 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{feature.title}</h4>
                    <p className="text-sm text-gray-600 mt-0.5">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* For Hosts */}
          <div className="bg-gradient-to-br from-secondary-50 to-green-50 rounded-2xl p-8">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-2xl">🏠</span>
              <h3 className="text-xl font-bold text-gray-900">For Hosts</h3>
            </div>
            <div className="space-y-5">
              {hostFeatures.map((feature, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="p-2 bg-white rounded-lg shadow-sm">
                    <feature.icon className="text-secondary-600 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{feature.title}</h4>
                    <p className="text-sm text-gray-600 mt-0.5">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-1 text-yellow-500">
            <FiStar className="fill-current" />
            <FiStar className="fill-current" />
            <FiStar className="fill-current" />
            <FiStar className="fill-current" />
            <FiStar className="fill-current" />
          </div>
          <p className="text-sm text-gray-500 mt-1">Rated 4.8/5 by 2000+ users</p>
        </div>
      </div>
    </section>
  );
};

export default Features;
