import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaTicketAlt, FaCalendarAlt, FaMapMarkerAlt, FaClock, FaDownload } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { bookingService } from '../services/bookingService';

const UserDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('upcoming');

  useEffect(() => {
    const fetchBookings = async () => {
      if (!user?.id) return;
      
      try {
        setLoading(true);
        const response = await bookingService.getUserBookings(user.id);
        
        if (response.success) {
          setBookings(response.data || []);
        } else {
          setError(response.message || 'Failed to fetch bookings');
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch bookings');
      } finally {
        setLoading(false);
      }
    };
    
    fetchBookings();
  }, [user]);

  const getBookingsByStatus = (status) => {
    const now = new Date();
    return bookings.filter(booking => {
      const journeyDate = new Date(booking.journeyDate);
      if (status === 'upcoming') {
        return journeyDate >= now && booking.bookingStatus !== 'cancelled';
      } else {
        return journeyDate < now || booking.bookingStatus === 'cancelled';
      }
    });
  };

  const handleDownloadTicket = (booking) => {
    const ticketContent = `
      BUS TICKET
      ==========
      Booking ID: ${booking.bookingId}
      Bus: ${booking.bus?.name || 'N/A'}
      Operator: ${booking.bus?.operator || 'N/A'}
      From: ${booking.route?.source || 'N/A'}
      To: ${booking.route?.destination || 'N/A'}
      Date: ${new Date(booking.journeyDate).toLocaleDateString()}
      Departure: ${booking.route?.departureTime || 'N/A'}
      Seats: ${booking.seats?.map(s => s.seatNumber).join(', ') || 'N/A'}
      Amount: ₹${booking.totalAmount}
      Status: ${booking.bookingStatus}
      Payment: ${booking.paymentStatus}
    `;
    
    const blob = new Blob([ticketContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ticket-${booking.bookingId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const BookingCard = ({ booking }) => (
    <div className="card p-6 hover:shadow-lg transition-shadow">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{booking.bus?.name || 'N/A'}</h3>
              <p className="text-gray-600">{booking.bus?.operator || 'N/A'}</p>
              <p className="text-sm text-primary-600 font-medium">Booking ID: {booking.bookingId}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              booking.bookingStatus === 'confirmed' 
                ? 'bg-green-100 text-green-800' 
                : booking.bookingStatus === 'cancelled'
                ? 'bg-red-100 text-red-800'
                : 'bg-yellow-100 text-yellow-800'
            }`}>
              {booking.bookingStatus?.charAt(0).toUpperCase() + booking.bookingStatus?.slice(1)}
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div className="flex items-center space-x-2">
              <FaMapMarkerAlt className="text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">From</p>
                <p className="font-medium">{booking.route?.source || 'N/A'}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <FaMapMarkerAlt className="text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">To</p>
                <p className="font-medium">{booking.route?.destination || 'N/A'}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <FaClock className="text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">Departure</p>
                <p className="font-medium">{booking.route?.departureTime || 'N/A'}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <FaCalendarAlt className="text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">Date</p>
                <p className="font-medium">
                  {new Date(booking.journeyDate).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Seats: {booking.seats?.map(s => s.seatNumber).join(', ') || 'N/A'}</p>
              <p className="text-lg font-semibold text-primary-600">₹{booking.totalAmount}</p>
            </div>
            <button
              onClick={() => handleDownloadTicket(booking)}
              className="flex items-center space-x-2 btn-secondary"
            >
              <FaDownload />
              <span>Download Ticket</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500">{error}</p>
          <button onClick={() => window.location.reload()} className="btn-primary mt-4">
            Retry
          </button>
        </div>
      </div>
    );
  }

  const upcomingBookings = getBookingsByStatus('upcoming');
  const pastBookings = getBookingsByStatus('past');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.name}!</h1>
          <p className="text-gray-600 mt-2">Manage your bus bookings and travel history</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card p-6 text-center">
            <FaTicketAlt className="text-3xl text-primary-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{bookings.length}</p>
            <p className="text-gray-600">Total Bookings</p>
          </div>
          <div className="card p-6 text-center">
            <FaCalendarAlt className="text-3xl text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{upcomingBookings.length}</p>
            <p className="text-gray-600">Upcoming Trips</p>
          </div>
          <div className="card p-6 text-center">
            <FaClock className="text-3xl text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{pastBookings.length}</p>
            <p className="text-gray-600">Completed Trips</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('upcoming')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'upcoming'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Upcoming Trips ({upcomingBookings.length})
              </button>
              <button
                onClick={() => setActiveTab('past')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'past'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Past Trips ({pastBookings.length})
              </button>
            </nav>
          </div>
        </div>

        {/* Bookings List */}
        <div className="space-y-4">
          {activeTab === 'upcoming' && (
            <>
              {upcomingBookings.length > 0 ? (
                upcomingBookings.map((booking, index) => (
                  <BookingCard key={index} booking={booking} />
                ))
              ) : (
                <div className="card p-12 text-center">
                  <FaTicketAlt className="text-4xl text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Upcoming Trips</h3>
                  <p className="text-gray-500 mb-6">
                    You don't have any upcoming bus bookings. Book your next trip now!
                  </p>
                  <button
                    onClick={() => navigate('/')}
                    className="btn-primary"
                  >
                    Book a Trip
                  </button>
                </div>
              )}
            </>
          )}

          {activeTab === 'past' && (
            <>
              {pastBookings.length > 0 ? (
                pastBookings.map((booking, index) => (
                  <BookingCard key={index} booking={booking} />
                ))
              ) : (
                <div className="card p-12 text-center">
                  <FaClock className="text-4xl text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Past Trips</h3>
                  <p className="text-gray-500">
                    Your completed trips will appear here.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;