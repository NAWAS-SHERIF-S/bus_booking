import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaPhone, FaEnvelope, FaArrowLeft } from 'react-icons/fa';

const BookingSummary = () => {
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState(null);
  const [passengerDetails, setPassengerDetails] = useState({
    name: '',
    phone: '',
    email: '',
    age: '',
    gender: 'male'
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const data = localStorage.getItem('currentBooking');
    if (data) {
      setBookingData(JSON.parse(data));
    } else {
      navigate('/');
    }

    // Pre-fill user details if logged in
    const user = localStorage.getItem('user');
    if (user) {
      const userData = JSON.parse(user);
      setPassengerDetails(prev => ({
        ...prev,
        name: userData.name || '',
        email: userData.email || '',
        phone: userData.phone || ''
      }));
    }
  }, [navigate]);

  const handleInputChange = (e) => {
    setPassengerDetails({
      ...passengerDetails,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!passengerDetails.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!passengerDetails.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(passengerDetails.phone)) {
      newErrors.phone = 'Phone number must be 10 digits';
    }

    if (!passengerDetails.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(passengerDetails.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!passengerDetails.age) {
      newErrors.age = 'Age is required';
    } else if (passengerDetails.age < 1 || passengerDetails.age > 100) {
      newErrors.age = 'Age must be between 1 and 100';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleProceedToPayment = () => {
    if (validateForm()) {
      const completeBooking = {
        ...bookingData,
        passengerDetails,
        bookingId: `BK${Date.now()}`,
        pnr: `PNR${Math.random().toString(36).substr(2, 6).toUpperCase()}`
      };
      localStorage.setItem('currentBooking', JSON.stringify(completeBooking));
      navigate('/payment');
    }
  };

  if (!bookingData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Loading booking details...</p>
        </div>
      </div>
    );
  }

  const { bus, selectedSeats, totalAmount } = bookingData;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
          >
            <FaArrowLeft />
            <span>Back to Seat Selection</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Passenger Details Form */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold mb-6">Passenger Details</h2>
            
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <FaUser className="absolute left-3 top-3 text-gray-400" />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={passengerDetails.name}
                    onChange={handleInputChange}
                    className={`input-field pl-10 ${errors.name ? 'border-red-500' : ''}`}
                    placeholder="Enter full name"
                  />
                </div>
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number *
                </label>
                <div className="relative">
                  <FaPhone className="absolute left-3 top-3 text-gray-400" />
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={passengerDetails.phone}
                    onChange={handleInputChange}
                    className={`input-field pl-10 ${errors.phone ? 'border-red-500' : ''}`}
                    placeholder="Enter phone number"
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={passengerDetails.email}
                    onChange={handleInputChange}
                    className={`input-field pl-10 ${errors.email ? 'border-red-500' : ''}`}
                    placeholder="Enter email address"
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">
                    Age *
                  </label>
                  <input
                    id="age"
                    name="age"
                    type="number"
                    value={passengerDetails.age}
                    onChange={handleInputChange}
                    className={`input-field ${errors.age ? 'border-red-500' : ''}`}
                    placeholder="Age"
                    min="1"
                    max="100"
                  />
                  {errors.age && (
                    <p className="mt-1 text-sm text-red-600">{errors.age}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">
                    Gender *
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    value={passengerDetails.gender}
                    onChange={handleInputChange}
                    className="input-field"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </form>
          </div>

          {/* Booking Summary */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold mb-6">Booking Summary</h2>
            
            <div className="space-y-4">
              {/* Bus Details */}
              <div className="border-b pb-4">
                <h3 className="font-medium text-gray-900">{bus.name}</h3>
                <p className="text-gray-600">{bus.operator}</p>
                <p className="text-sm text-gray-500">{bus.busType}</p>
              </div>

              {/* Journey Details */}
              <div className="border-b pb-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">From</p>
                    <p className="font-medium">{bus.from}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">To</p>
                    <p className="font-medium">{bus.to}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Departure</p>
                    <p className="font-medium">{bus.departureTime}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Arrival</p>
                    <p className="font-medium">{bus.arrivalTime}</p>
                  </div>
                </div>
              </div>

              {/* Seat Details */}
              <div className="border-b pb-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Selected Seats:</span>
                  <span className="font-medium">{selectedSeats.join(', ')}</span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-gray-600">Number of Seats:</span>
                  <span className="font-medium">{selectedSeats.length}</span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-gray-600">Price per Seat:</span>
                  <span className="font-medium">₹{bus.price}</span>
                </div>
              </div>

              {/* Total Amount */}
              <div className="pt-4">
                <div className="flex justify-between items-center text-lg font-semibold">
                  <span>Total Amount:</span>
                  <span className="text-primary-600">₹{totalAmount}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleProceedToPayment}
              className="btn-primary w-full mt-6"
            >
              Proceed to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;