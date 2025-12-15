import { FaBus, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <FaBus className="text-primary-500 text-2xl" />
              <span className="text-xl font-bold">BusBooker</span>
            </div>
            <p className="text-gray-400 mb-4">
              Your trusted partner for comfortable and safe bus travel across India.
            </p>
            <div className="flex space-x-4">
              <FaFacebook className="text-gray-400 hover:text-primary-500 cursor-pointer" />
              <FaTwitter className="text-gray-400 hover:text-primary-500 cursor-pointer" />
              <FaInstagram className="text-gray-400 hover:text-primary-500 cursor-pointer" />
              <FaLinkedin className="text-gray-400 hover:text-primary-500 cursor-pointer" />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
              <li><a href="#" className="hover:text-white">Help</a></li>
              <li><a href="#" className="hover:text-white">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Bus Booking</a></li>
              <li><a href="#" className="hover:text-white">Route Planning</a></li>
              <li><a href="#" className="hover:text-white">Travel Insurance</a></li>
              <li><a href="#" className="hover:text-white">Group Booking</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-2 text-gray-400">
              <p>📧 support@busbooker.com</p>
              <p>📞 1800-123-4567</p>
              <p>📍 Mumbai, Maharashtra, India</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 BusBooker. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;