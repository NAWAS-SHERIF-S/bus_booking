import { FaStar, FaWifi, FaSnowflake, FaBolt, FaUser } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const BusCard = ({ bus }) => {
  const navigate = useNavigate();

  const getAmenityIcon = (amenity) => {
    switch (amenity.toLowerCase()) {
      case 'wifi': return <FaWifi />;
      case 'ac': return <FaSnowflake />;
      case 'charging point': return <FaBolt />;
      default: return <FaUser />;
    }
  };

  const handleSelectSeats = () => {
    const busId = bus.bus?._id || bus._id || bus.id;
    console.log('Navigating to seat selection with bus ID:', busId);
    navigate(`/seat-selection/${busId}`, { state: { bus, route: bus } });
  };

  return (
    <div className="card p-6 hover:shadow-lg transition-shadow">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">{bus.bus?.name || bus.name}</h3>
              <p className="text-gray-600">{bus.bus?.operator || bus.operator}</p>
              <p className="text-sm text-gray-500">{bus.bus?.busType || bus.busType}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-500">Departure</p>
              <p className="font-semibold">{bus.departureTime}</p>
              <p className="text-sm text-gray-600">{bus.source}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Duration</p>
              <p className="font-semibold">{bus.duration}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Arrival</p>
              <p className="font-semibold">{bus.arrivalTime}</p>
              <p className="text-sm text-gray-600">{bus.destination}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Available Seats</p>
              <p className="font-semibold text-green-600">{bus.availableSeats || bus.bus?.totalSeats}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {(bus.bus?.amenities || bus.amenities || []).map((amenity, index) => (
              <span key={index} className="flex items-center space-x-1 bg-gray-100 px-2 py-1 rounded text-sm">
                {getAmenityIcon(amenity)}
                <span>{amenity}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="lg:ml-6 flex flex-col items-end">
          <div className="text-right mb-4">
            <p className="text-2xl font-bold text-primary-600">₹{bus.price}</p>
            <p className="text-sm text-gray-500">per seat</p>
          </div>
          <button
            onClick={handleSelectSeats}
            className="btn-primary w-full lg:w-auto"
            disabled={(bus.availableSeats || bus.bus?.totalSeats) === 0}
          >
            {(bus.availableSeats || bus.bus?.totalSeats) === 0 ? 'Sold Out' : 'Select Seats'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BusCard;