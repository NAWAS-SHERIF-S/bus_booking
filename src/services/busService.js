import { buses } from '../mockData/buses';

export const busService = {
  // Search buses
  searchBuses: async (searchParams) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const { source, destination, date } = searchParams;
        
        // Filter buses based on source and destination
        const filteredBuses = buses.filter(bus => 
          bus.from.toLowerCase() === source.toLowerCase() && 
          bus.to.toLowerCase() === destination.toLowerCase()
        );
        
        resolve({
          success: true,
          data: filteredBuses,
          message: `Found ${filteredBuses.length} buses`
        });
      }, 800);
    });
  },

  // Get bus details
  getBusDetails: async (busId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const bus = buses.find(b => b.id === parseInt(busId));
        
        if (bus) {
          resolve({
            success: true,
            data: bus
          });
        } else {
          reject({
            response: {
              data: {
                success: false,
                message: 'Bus not found'
              }
            }
          });
        }
      }, 500);
    });
  },

  // Get seat layout
  getSeatLayout: async (busId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Generate mock seat layout
        const bus = buses.find(b => b.id === parseInt(busId));
        const totalSeats = bus?.totalSeats || 40;
        const availableSeats = bus?.availableSeats || 20;
        
        const seatLayout = [];
        for (let i = 1; i <= totalSeats; i++) {
          seatLayout.push({
            seatNumber: `${i}`,
            isAvailable: Math.random() > 0.3,
            price: bus?.price || 500,
            type: i <= 20 ? 'lower' : 'upper'
          });
        }
        
        resolve({
          success: true,
          data: {
            busId: parseInt(busId),
            seats: seatLayout,
            totalSeats: totalSeats,
            availableSeats: availableSeats
          }
        });
      }, 500);
    });
  }
};