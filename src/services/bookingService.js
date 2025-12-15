// Mock bookings storage
const getStoredBookings = () => {
  const bookings = localStorage.getItem('userBookings');
  return bookings ? JSON.parse(bookings) : [];
};

const saveBookings = (bookings) => {
  localStorage.setItem('userBookings', JSON.stringify(bookings));
};

export const bookingService = {
  // Create booking
  createBooking: async (bookingData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const bookings = getStoredBookings();
        const newBooking = {
          ...bookingData,
          bookingId: `BK${Date.now()}`,
          bookingStatus: 'confirmed',
          paymentStatus: 'paid',
          createdAt: new Date().toISOString()
        };
        
        bookings.push(newBooking);
        saveBookings(bookings);
        
        resolve({
          success: true,
          data: newBooking,
          message: 'Booking created successfully'
        });
      }, 500);
    });
  },

  // Get user bookings
  getUserBookings: async (userId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const bookings = getStoredBookings();
        const userBookings = bookings.filter(booking => booking.userId === userId);
        
        resolve({
          success: true,
          data: userBookings
        });
      }, 300);
    });
  },

  // Get booking details
  getBooking: async (bookingId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const bookings = getStoredBookings();
        const booking = bookings.find(b => b.bookingId === bookingId);
        
        if (booking) {
          resolve({
            success: true,
            data: booking
          });
        } else {
          reject({
            response: {
              data: {
                success: false,
                message: 'Booking not found'
              }
            }
          });
        }
      }, 300);
    });
  },

  // Cancel booking
  cancelBooking: async (bookingId, reason) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const bookings = getStoredBookings();
        const bookingIndex = bookings.findIndex(b => b.bookingId === bookingId);
        
        if (bookingIndex !== -1) {
          bookings[bookingIndex].bookingStatus = 'cancelled';
          bookings[bookingIndex].cancellationReason = reason;
          saveBookings(bookings);
        }
        
        resolve({
          success: true,
          message: 'Booking cancelled successfully'
        });
      }, 500);
    });
  },

  // Process payment
  processPayment: async (bookingId, paymentData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          message: 'Payment processed successfully',
          transactionId: `TXN${Date.now()}`
        });
      }, 1000);
    });
  }
};