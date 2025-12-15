import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { FaArrowLeft, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import SeatLayout from '../components/bus/SeatLayout';
import { busService } from '../services/busService';

const SeatSelection = () => {
  const { busId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [bus, setBus] = useState(location.state?.bus || null);
  const [seatLayout, setSeatLayout] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(!bus);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBusData = async () => {
      try {
        setLoading(true);
        
        if (!bus) {
          const busResponse = await busService.getBusDetails(busId);
          if (busResponse.success) {
            setBus(busResponse.data);
          }
        }
        
        const seatResponse = await busService.getSeatLayout(busId);
        if (seatResponse.success) {
          setSeatLayout(seatResponse.data);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load bus details');
      } finally {
        setLoading(false);
      }
    };
    
    fetchBusData();
  }, [busId, bus]);

  const handleSeatSelect = (seatId) => {
    setSelectedSeats(prev => {
      if (prev.includes(seatId)) {
        return prev.filter(id => id !== seatId);
      } else {
        if (prev.length < 6) { // Max 6 seats per booking
          return [...prev, seatId];
        }
        return prev;
      }
    });
  };

  const handleProceed = () => {
    if (selectedSeats.length > 0) {
      const bookingData = {
        bus,
        seatLayout,
        selectedSeats,
        totalAmount: selectedSeats.length * bus.price
      };
      localStorage.setItem('currentBooking', JSON.stringify(bookingData));
      navigate('/booking-summary');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Loading bus details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500">{error}</p>
          <button onClick={() => navigate(-1)} className="btn-primary mt-4">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!bus) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Bus not found</p>
          <button onClick={() => navigate(-1)} className="btn-primary mt-4">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
          >
            <FaArrowLeft />
            <span>Back to Search</span>
          </button>
        </div>

        {/* Bus Info */}
        <div className="card p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{bus.bus?.name || bus.name}</h1>
              <p className="text-gray-600 mb-4">{bus.bus?.operator || bus.operator} • {bus.bus?.busType || bus.busType}</p>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="flex items-center space-x-2">
                  <FaMapMarkerAlt className="text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">From</p>
                    <p className="font-medium">{bus.source || bus.from}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <FaMapMarkerAlt className="text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">To</p>
                    <p className="font-medium">{bus.destination || bus.to}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <FaClock className="text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Departure</p>
                    <p className="font-medium">{bus.departureTime}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <FaClock className="text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Arrival</p>
                    <p className="font-medium">{bus.arrivalTime}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 lg:mt-0 text-right">
              <p className="text-2xl font-bold text-primary-600">₹{bus.price}</p>
              <p className="text-sm text-gray-500">per seat</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Seat Layout */}
          <div className="lg:col-span-2">
            <SeatLayout
              busType={bus.bus?.busType || bus.busType}
              seatLayout={seatLayout}
              onSeatSelect={handleSeatSelect}
              selectedSeats={selectedSeats}
            />
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h3 className="text-lg font-semibold mb-4">Booking Summary</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Selected Seats:</span>
                  <span className="font-medium">
                    {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Seat Price:</span>
                  <span className="font-medium">₹{bus.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Number of Seats:</span>
                  <span className="font-medium">{selectedSeats.length}</span>
                </div>
                <hr />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total Amount:</span>
                  <span className="text-primary-600">₹{selectedSeats.length * bus.price}</span>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleProceed}
                  disabled={selectedSeats.length === 0}
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                    selectedSeats.length > 0
                      ? 'bg-primary-600 hover:bg-primary-700 text-white'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Proceed to Book ({selectedSeats.length} seat{selectedSeats.length !== 1 ? 's' : ''})
                </button>
                
                <p className="text-xs text-gray-500 text-center">
                  You can select up to 6 seats per booking
                </p>
              </div>

              {/* Seat Legend */}
              <div className="mt-6 pt-6 border-t">
                <h4 className="font-medium mb-3">Seat Legend</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-gray-200 rounded"></div>
                    <span>Available</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span>Selected</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-red-500 rounded"></div>
                    <span>Booked</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;