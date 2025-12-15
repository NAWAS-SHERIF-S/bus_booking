import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaFilter, FaSortAmountDown } from 'react-icons/fa';
import BusCard from '../components/bus/BusCard';
import { busService } from '../services/busService';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const [filteredBuses, setFilteredBuses] = useState([]);
  const [filters, setFilters] = useState({
    busType: '',
    priceRange: '',
    departureTime: '',
    rating: ''
  });
  const [sortBy, setSortBy] = useState('price');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [buses, setBuses] = useState([]);
  
  const source = searchParams.get('source');
  const destination = searchParams.get('destination');
  const date = searchParams.get('date');

  useEffect(() => {
    const fetchBuses = async () => {
      if (!source || !destination || !date) return;
      
      try {
        setLoading(true);
        setError(null);
        const response = await busService.searchBuses({ source, destination, date });
        
        if (response.success) {
          setBuses(response.data || []);
        } else {
          setError(response.message || 'Failed to fetch buses');
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch buses');
      } finally {
        setLoading(false);
      }
    };
    
    fetchBuses();
  }, [source, destination, date]);

  useEffect(() => {
    // Filter buses based on filters
    let filtered = [...buses];

    // Apply filters
    if (filters.busType) {
      filtered = filtered.filter(bus => 
        bus.bus?.busType?.toLowerCase().includes(filters.busType.toLowerCase())
      );
    }

    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number);
      filtered = filtered.filter(bus => 
        bus.price >= min && (max ? bus.price <= max : true)
      );
    }

    if (filters.departureTime) {
      filtered = filtered.filter(bus => {
        const hour = parseInt(bus.departureTime?.split(':')[0] || '0');
        switch (filters.departureTime) {
          case 'morning': return hour >= 6 && hour < 12;
          case 'afternoon': return hour >= 12 && hour < 18;
          case 'evening': return hour >= 18 && hour < 24;
          case 'night': return hour >= 0 && hour < 6;
          default: return true;
        }
      });
    }

    // Sort buses
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price': return a.price - b.price;
        case 'departure': return (a.departureTime || '').localeCompare(b.departureTime || '');
        case 'duration': return (a.duration || '').localeCompare(b.duration || '');
        default: return 0;
      }
    });

    setFilteredBuses(filtered);
  }, [buses, filters, sortBy]);

  const handleFilterChange = (filterType, value) => {
    setFilters({
      ...filters,
      [filterType]: value
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Summary */}
        <div className="card p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {source} → {destination}
              </h1>
              <p className="text-gray-600">
                {new Date(date).toLocaleDateString('en-IN', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <p className="text-lg font-semibold text-primary-600">
                {filteredBuses.length} buses found
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="card p-6 sticky top-24">
              <div className="flex items-center space-x-2 mb-6">
                <FaFilter className="text-primary-600" />
                <h2 className="text-lg font-semibold">Filters</h2>
              </div>

              {/* Bus Type Filter */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Bus Type</h3>
                <div className="space-y-2">
                  {['AC Sleeper', 'AC Semi Sleeper', 'AC Seater', 'Non AC'].map(type => (
                    <label key={type} className="flex items-center">
                      <input
                        type="radio"
                        name="busType"
                        value={type}
                        checked={filters.busType === type}
                        onChange={(e) => handleFilterChange('busType', e.target.value)}
                        className="mr-2"
                      />
                      <span className="text-sm">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Price Range</h3>
                <div className="space-y-2">
                  {[
                    { label: 'Under ₹300', value: '0-300' },
                    { label: '₹300 - ₹500', value: '300-500' },
                    { label: '₹500 - ₹700', value: '500-700' },
                    { label: 'Above ₹700', value: '700' }
                  ].map(range => (
                    <label key={range.value} className="flex items-center">
                      <input
                        type="radio"
                        name="priceRange"
                        value={range.value}
                        checked={filters.priceRange === range.value}
                        onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                        className="mr-2"
                      />
                      <span className="text-sm">{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Departure Time Filter */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Departure Time</h3>
                <div className="space-y-2">
                  {[
                    { label: 'Morning (6AM - 12PM)', value: 'morning' },
                    { label: 'Afternoon (12PM - 6PM)', value: 'afternoon' },
                    { label: 'Evening (6PM - 12AM)', value: 'evening' },
                    { label: 'Night (12AM - 6AM)', value: 'night' }
                  ].map(time => (
                    <label key={time.value} className="flex items-center">
                      <input
                        type="radio"
                        name="departureTime"
                        value={time.value}
                        checked={filters.departureTime === time.value}
                        onChange={(e) => handleFilterChange('departureTime', e.target.value)}
                        className="mr-2"
                      />
                      <span className="text-sm">{time.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Rating</h3>
                <div className="space-y-2">
                  {['4.0', '3.5', '3.0'].map(rating => (
                    <label key={rating} className="flex items-center">
                      <input
                        type="radio"
                        name="rating"
                        value={rating}
                        checked={filters.rating === rating}
                        onChange={(e) => handleFilterChange('rating', e.target.value)}
                        className="mr-2"
                      />
                      <span className="text-sm">{rating}+ Stars</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setFilters({ busType: '', priceRange: '', departureTime: '', rating: '' })}
                className="btn-secondary w-full"
              >
                Clear All Filters
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="lg:w-3/4">
            {/* Sort Options */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <FaSortAmountDown className="text-gray-600" />
                <span className="text-gray-700">Sort by:</span>
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input-field w-auto"
              >
                <option value="price">Price (Low to High)</option>
                <option value="rating">Rating (High to Low)</option>
                <option value="departure">Departure Time</option>
                <option value="duration">Duration</option>
              </select>
            </div>

            {/* Bus List */}
            <div className="space-y-4">
              {loading ? (
                <div className="card p-12 text-center">
                  <p className="text-gray-500 text-lg">Searching for buses...</p>
                </div>
              ) : error ? (
                <div className="card p-12 text-center">
                  <p className="text-red-500 text-lg">{error}</p>
                </div>
              ) : filteredBuses.length > 0 ? (
                filteredBuses.map(bus => (
                  <BusCard key={bus._id || bus.id} bus={bus} />
                ))
              ) : (
                <div className="card p-12 text-center">
                  <p className="text-gray-500 text-lg">
                    No buses found for your search criteria.
                  </p>
                  <p className="text-gray-400 mt-2">
                    Try adjusting your filters or search for a different route.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;