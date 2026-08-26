import { FiSearch, FiCalendar, FiNavigation, FiCheckCircle } from 'react-icons/fi';

const steps = [
  {
    icon: FiSearch,
    title: 'Search Location',
    description: 'Enter your destination or use GPS to find nearby parking spaces available for booking.',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: FiCalendar,
    title: 'Book Your Spot',
    description: 'Choose your preferred spot, select duration (hourly/daily), and confirm your booking.',
    color: 'bg-green-100 text-green-600',
  },
  {
    icon: FiNavigation,
    title: 'Navigate & Park',
    description: 'Get directions to the exact location. The host is notified and your spot is reserved.',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    icon: FiCheckCircle,
    title: 'Pay & Go',
    description: 'Park your vehicle safely. Pay online when done. Rate your experience.',
    color: 'bg-orange-100 text-orange-600',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle mt-3">
            Book parking in 4 simple steps — faster than finding a spot yourself
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative text-center">
              {/* Step Number */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 bg-primary-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                {index + 1}
              </div>

              {/* Card */}
              <div className="card pt-8">
                <div className={`inline-flex p-4 rounded-xl ${step.color} mb-4`}>
                  <step.icon className="text-2xl" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
              </div>

              {/* Connector Line (hidden on last item & mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 border-t-2 border-dashed border-gray-300"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
