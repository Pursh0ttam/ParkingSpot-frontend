import HeroSection from '../components/home/HeroSection';
import HowItWorks from '../components/home/HowItWorks';
import Features from '../components/home/Features';
import Testimonials from '../components/home/Testimonials';
import CTASection from '../components/home/CTASection';

const Home = () => {
  return (
    <div>
      <HeroSection />
      <HowItWorks />
      <Features />
      <Testimonials />
      <CTASection />
    </div>
  );
};

export default Home;
