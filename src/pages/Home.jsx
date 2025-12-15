import { FaBus, FaShieldAlt, FaClock, FaUsers } from 'react-icons/fa';
import SearchForm from '../components/common/SearchForm';

const Home = () => {
  const features = [
    {
      icon: <FaBus className="text-3xl text-primary-600" />,
      title: "Wide Network",
      description: "Travel to 1000+ destinations across India with our extensive bus network."
    },
    {
      icon: <FaShieldAlt className="text-3xl text-primary-600" />,
      title: "Safe & Secure",
      description: "Your safety is our priority. All buses are regularly maintained and sanitized."
    },
    {
      icon: <FaClock className="text-3xl text-primary-600" />,
      title: "24/7 Support",
      description: "Round-the-clock customer support to assist you with your travel needs."
    },
    {
      icon: <FaUsers className="text-3xl text-primary-600" />,
      title: "Trusted by Millions",
      description: "Join millions of satisfied customers who choose us for their bus travel."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Book Your Bus Journey
            </h1>
            <p className="text-xl md:text-2xl opacity-90 mb-8">
              Safe, Comfortable & Affordable Travel
            </p>
          </div>
          
          <SearchForm className="max-w-4xl mx-auto" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose BusBooker?
            </h2>
            <p className="text-lg text-gray-600">
              Experience the best in bus travel with our premium services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-2">1000+</div>
              <div className="text-gray-600">Destinations</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-2">5000+</div>
              <div className="text-gray-600">Daily Trips</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-2">10M+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-2">4.5★</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
};

export default Home;