import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCreditCard, FaUniversity, FaMobile, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { bookingService } from '../services/bookingService';

const Payment = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [bookingData, setBookingData] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem('currentBooking');
    if (data) {
      setBookingData(JSON.parse(data));
    } else {
      navigate('/');
    }
  }, [navigate]);

  const handleCardInputChange = (e) => {
    let value = e.target.value;
    
    // Format card number
    if (e.target.name === 'cardNumber') {
      value = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
      if (value.length > 19) return;
    }
    
    // Format expiry date
    if (e.target.name === 'expiryDate') {
      value = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
      if (value.length > 5) return;
    }
    
    // Format CVV
    if (e.target.name === 'cvv') {
      value = value.replace(/\D/g, '');
      if (value.length > 3) return;
    }

    setCardDetails({
      ...cardDetails,
      [e.target.name]: value
    });
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
      
      // Create booking object
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      
      const completedBooking = {
        _id: `booking_${Date.now()}`,
        bookingId: `BKG${Date.now()}`,
        userId: user.id,
        bus: bookingData.bus,
        route: bookingData.route || bookingData.bus,
        journeyDate: tomorrow.toISOString(),
        seats: bookingData.selectedSeats.map(seatNumber => ({
          seatNumber: seatNumber.toString(),
          passengerName: bookingData.passengerDetails.name,
          passengerAge: parseInt(bookingData.passengerDetails.age),
          passengerGender: bookingData.passengerDetails.gender
        })),
        totalAmount: bookingData.totalAmount,
        paymentMethod,
        paymentStatus: 'completed',
        bookingStatus: 'confirmed',
        createdAt: new Date().toISOString()
      };
      
      // Save to localStorage
      const existingBookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
      existingBookings.push(completedBooking);
      localStorage.setItem('userBookings', JSON.stringify(existingBookings));
      
      // Clear current booking
      localStorage.removeItem('currentBooking');
      
      // Redirect to dashboard after 3 seconds
      setTimeout(() => {
        navigate('/dashboard');
      }, 3000);
    }, 2000);
  };

  if (!bookingData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Loading payment details...</p>
        </div>
      </div>
    );
  }

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="card p-8 max-w-md mx-auto text-center">
          <FaCheckCircle className="text-6xl text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
          <p className="text-gray-600 mb-4">
            Your booking has been confirmed. PNR: <strong>{bookingData.pnr}</strong>
          </p>
          <p className="text-sm text-gray-500">
            Redirecting to dashboard in 3 seconds...
          </p>
        </div>
      </div>
    );
  }

  const { bus, selectedSeats, totalAmount, passengerDetails } = bookingData;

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
            <span>Back to Booking Summary</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Payment Methods */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold mb-6">Payment Method</h2>
            
            {/* Payment Method Selection */}
            <div className="space-y-4 mb-6">
              <div
                className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                  paymentMethod === 'card' ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                }`}
                onClick={() => setPaymentMethod('card')}
              >
                <div className="flex items-center space-x-3">
                  <FaCreditCard className="text-primary-600" />
                  <div>
                    <p className="font-medium">Credit/Debit Card</p>
                    <p className="text-sm text-gray-500">Visa, Mastercard, RuPay</p>
                  </div>
                </div>
              </div>

              <div
                className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                  paymentMethod === 'netbanking' ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                }`}
                onClick={() => setPaymentMethod('netbanking')}
              >
                <div className="flex items-center space-x-3">
                  <FaUniversity className="text-primary-600" />
                  <div>
                    <p className="font-medium">Net Banking</p>
                    <p className="text-sm text-gray-500">All major banks supported</p>
                  </div>
                </div>
              </div>

              <div
                className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                  paymentMethod === 'upi' ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                }`}
                onClick={() => setPaymentMethod('upi')}
              >
                <div className="flex items-center space-x-3">
                  <FaMobile className="text-primary-600" />
                  <div>
                    <p className="font-medium">UPI</p>
                    <p className="text-sm text-gray-500">PhonePe, Google Pay, Paytm</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card Details Form */}
            {paymentMethod === 'card' && (
              <div className="space-y-4">
                <h3 className="font-medium text-gray-900">Card Details</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    name="cardholderName"
                    value={cardDetails.cardholderName}
                    onChange={handleCardInputChange}
                    className="input-field"
                    placeholder="Enter cardholder name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Card Number
                  </label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={cardDetails.cardNumber}
                    onChange={handleCardInputChange}
                    className="input-field"
                    placeholder="1234 5678 9012 3456"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      name="expiryDate"
                      value={cardDetails.expiryDate}
                      onChange={handleCardInputChange}
                      className="input-field"
                      placeholder="MM/YY"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      CVV
                    </label>
                    <input
                      type="text"
                      name="cvv"
                      value={cardDetails.cvv}
                      onChange={handleCardInputChange}
                      className="input-field"
                      placeholder="123"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'netbanking' && (
              <div>
                <h3 className="font-medium text-gray-900 mb-4">Select Your Bank</h3>
                <select className="input-field">
                  <option>Select Bank</option>
                  <option>State Bank of India</option>
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>Axis Bank</option>
                  <option>Punjab National Bank</option>
                </select>
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div>
                <h3 className="font-medium text-gray-900 mb-4">UPI ID</h3>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Enter UPI ID (e.g., user@paytm)"
                />
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
            
            <div className="space-y-4">
              {/* Bus Details */}
              <div className="border-b pb-4">
                <h3 className="font-medium text-gray-900">{bus.name}</h3>
                <p className="text-gray-600">{bus.operator}</p>
                <p className="text-sm text-gray-500">{bus.from} → {bus.to}</p>
                <p className="text-sm text-gray-500">{bus.departureTime} - {bus.arrivalTime}</p>
              </div>

              {/* Passenger Details */}
              <div className="border-b pb-4">
                <h4 className="font-medium text-gray-900 mb-2">Passenger Details</h4>
                <p className="text-sm text-gray-600">{passengerDetails.name}</p>
                <p className="text-sm text-gray-600">{passengerDetails.phone}</p>
                <p className="text-sm text-gray-600">{passengerDetails.email}</p>
              </div>

              {/* Seat Details */}
              <div className="border-b pb-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Seats:</span>
                  <span className="font-medium">{selectedSeats.join(', ')}</span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-gray-600">Price per Seat:</span>
                  <span className="font-medium">₹{bus.price}</span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-gray-600">Number of Seats:</span>
                  <span className="font-medium">{selectedSeats.length}</span>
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
              onClick={handlePayment}
              disabled={isProcessing}
              className={`w-full mt-6 py-3 px-4 rounded-lg font-medium transition-colors ${
                isProcessing
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-primary-600 hover:bg-primary-700'
              } text-white`}
            >
              {isProcessing ? 'Processing Payment...' : `Pay ₹${totalAmount}`}
            </button>

            <p className="text-xs text-gray-500 text-center mt-4">
              Your payment is secured with 256-bit SSL encryption
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;