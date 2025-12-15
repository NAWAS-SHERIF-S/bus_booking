import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaCalendarAlt, FaSearch, FaExchangeAlt } from 'react-icons/fa';

const cities = [
  'Chennai', 'Coimbatore', 'Madurai', 'Salem', 'Tiruchirappalli', 'Tirunelveli',
  'Erode', 'Vellore', 'Thoothukudi', 'Dindigul', 'Thanjavur', 'Ranipet',
  'Sivakasi', 'Karur', 'Udhagamandalam', 'Hosur', 'Nagercoil', 'Kanchipuram'
];

const SearchForm = ({ className = "" }) => {
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: ''
  });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value
    });
  };

  const handleSwapCities = () => {
    setSearchData({
      ...searchData,
      from: searchData.to,
      to: searchData.from
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchData.from && searchData.to && searchData.date) {
      navigate(`/search?source=${searchData.from}&destination=${searchData.to}&date=${searchData.date}`);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <form onSubmit={handleSubmit} className={`card p-6 ${className}`}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2 text-center">From</label>
          <div className="relative">
            <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <select
              name="from"
              value={searchData.from}
              onChange={handleInputChange}
              className="input-field pl-10 text-center"
              required
            >
              <option value="">Select City</option>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2 text-center">To</label>
          <div className="relative">
            <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <select
              name="to"
              value={searchData.to}
              onChange={handleInputChange}
              className="input-field pl-10 text-center"
              required
            >
              <option value="">Select City</option>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2 text-center">Date</label>
          <div className="relative">
            <FaCalendarAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="date"
              name="date"
              value={searchData.date}
              onChange={handleInputChange}
              min={today}
              className="input-field pl-10 text-center"
              required
            />
          </div>
        </div>

        <div>
          <button
            type="submit"
            className="btn-primary w-full flex items-center justify-center space-x-2"
          >
            <FaSearch />
            <span>Search Buses</span>
          </button>
        </div>
      </div>
    </form>
  );
};

export default SearchForm;