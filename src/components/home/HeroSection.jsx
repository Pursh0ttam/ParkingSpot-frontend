import SearchBar from './SearchBar';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-dark-100 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-secondary-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-secondary-400 rounded-full animate-pulse"></span>
            <span className="text-sm font-medium">Now available in your city</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Find Parking in
            <span className="text-secondary-400"> Seconds</span>,
            <br />
            Not Hours
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10">
            Book affordable parking spaces near your destination. 
            Homeowners share their unused space, drivers save time and money.
          </p>

          {/* Search Bar */}
          <div className="flex justify-center">
            <SearchBar />
          </div>

          {/* Stats */}
          <div className="mt-12 flex justify-center gap-8 md:gap-16 text-center">
            <div>
              <p className="text-2xl md:text-3xl font-bold">500+</p>
              <p className="text-sm text-gray-300">Parking Spots</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold">2000+</p>
              <p className="text-sm text-gray-300">Happy Drivers</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold">₹20/hr</p>
              <p className="text-sm text-gray-300">Starting Price</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
