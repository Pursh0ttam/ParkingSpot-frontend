import { FiStar } from 'react-icons/fi';

const testimonials = [
  {
    name: 'Rahul S.',
    role: 'Driver',
    avatar: '🧑',
    rating: 5,
    text: 'Found parking right next to the market! Saved 30 minutes of circling around. The host was very friendly.',
  },
  {
    name: 'Priya M.',
    role: 'Host',
    avatar: '👩',
    rating: 5,
    text: 'I earn ₹8000/month just by renting my unused parking space. Best passive income ever!',
  },
  {
    name: 'Amit K.',
    role: 'Driver',
    avatar: '👨',
    rating: 4,
    text: 'Much cheaper than commercial parking lots. I use ParkSpot every time I go to the office now.',
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="section-title">What Our Users Say</h2>
          <p className="section-subtitle mt-3">
            Trusted by thousands of drivers and hosts across the city
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div key={index} className="card">
              {/* Stars */}
              <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FiStar
                    key={i}
                    className={`text-sm ${i < item.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-600 text-sm leading-relaxed mb-4">"{item.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                <span className="text-2xl">{item.avatar}</span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
