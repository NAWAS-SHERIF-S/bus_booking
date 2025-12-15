import { useState } from 'react';
import { FaUser } from 'react-icons/fa';

const SeatLayout = ({ busType, onSeatSelect, selectedSeats = [] }) => {
  const [bookedSeats] = useState(['5', '12', '18', '25', '33']); // Mock booked seats

  const generateSeats = () => {
    if (busType.toLowerCase().includes('sleeper')) {
      return generateSleeperSeats();
    } else {
      return generateSeaterSeats();
    }
  };

  const generateSleeperSeats = () => {
    const seats = [];
    let seatNumber = 1;
    
    for (let row = 1; row <= 10; row++) {
      seats.push(
        { id: seatNumber.toString(), type: 'lower', position: 'left', row },
        { id: (seatNumber + 1).toString(), type: 'upper', position: 'left', row },
        { id: (seatNumber + 2).toString(), type: 'lower', position: 'right', row },
        { id: (seatNumber + 3).toString(), type: 'upper', position: 'right', row }
      );
      seatNumber += 4;
    }
    return seats;
  };

  const generateSeaterSeats = () => {
    const seats = [];
    let seatNumber = 1;
    
    for (let row = 1; row <= 12; row++) {
      seats.push(
        { id: seatNumber.toString(), row, position: 'left' },
        { id: (seatNumber + 1).toString(), row, position: 'center' },
        { id: (seatNumber + 2).toString(), row, position: 'right' },
        { id: (seatNumber + 3).toString(), row, position: 'far-right' }
      );
      seatNumber += 4;
    }
    return seats;
  };

  const getSeatStatus = (seatId) => {
    if (bookedSeats.includes(seatId)) return 'booked';
    if (selectedSeats.includes(seatId)) return 'selected';
    return 'available';
  };

  const getSeatClass = (status) => {
    switch (status) {
      case 'booked':
        return 'bg-red-500 text-white cursor-not-allowed';
      case 'selected':
        return 'bg-green-500 text-white cursor-pointer';
      case 'available':
        return 'bg-gray-200 hover:bg-gray-300 cursor-pointer';
      default:
        return 'bg-gray-200';
    }
  };

  const handleSeatClick = (seatId) => {
    const status = getSeatStatus(seatId);
    if (status !== 'booked') {
      onSeatSelect(seatId);
    }
  };

  const seats = generateSeats();

  if (busType.toLowerCase().includes('sleeper')) {
    return (
      <div className="bg-white p-6 rounded-lg">
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4">Select Your Seats</h3>
          <div className="flex items-center space-x-6 text-sm">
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

        <div className="border-2 border-gray-300 rounded-lg p-4 bg-gray-50">
          <div className="text-center mb-4 text-sm text-gray-600">Driver</div>
          
          <div className="grid grid-cols-2 gap-8">
            {/* Left Side */}
            <div className="space-y-2">
              {Array.from({ length: 10 }, (_, row) => (
                <div key={row} className="flex space-x-1">
                  <div
                    className={`w-12 h-6 rounded text-xs flex items-center justify-center ${getSeatClass(getSeatStatus((row * 4 - 3).toString()))}`}
                    onClick={() => handleSeatClick((row * 4 - 3).toString())}
                  >
                    {row * 4 - 3}
                  </div>
                  <div
                    className={`w-12 h-6 rounded text-xs flex items-center justify-center ${getSeatClass(getSeatStatus((row * 4 - 2).toString()))}`}
                    onClick={() => handleSeatClick((row * 4 - 2).toString())}
                  >
                    {row * 4 - 2}
                  </div>
                </div>
              ))}
            </div>

            {/* Right Side */}
            <div className="space-y-2">
              {Array.from({ length: 10 }, (_, row) => (
                <div key={row} className="flex space-x-1">
                  <div
                    className={`w-12 h-6 rounded text-xs flex items-center justify-center ${getSeatClass(getSeatStatus((row * 4 - 1).toString()))}`}
                    onClick={() => handleSeatClick((row * 4 - 1).toString())}
                  >
                    {row * 4 - 1}
                  </div>
                  <div
                    className={`w-12 h-6 rounded text-xs flex items-center justify-center ${getSeatClass(getSeatStatus((row * 4).toString()))}`}
                    onClick={() => handleSeatClick((row * 4).toString())}
                  >
                    {row * 4}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Seater Layout
  return (
    <div className="bg-white p-6 rounded-lg">
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4">Select Your Seats</h3>
        <div className="flex items-center space-x-6 text-sm">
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

      <div className="border-2 border-gray-300 rounded-lg p-4 bg-gray-50">
        <div className="text-center mb-4 text-sm text-gray-600">Driver</div>
        
        <div className="space-y-2">
          {Array.from({ length: 12 }, (_, row) => {
            const rowLetter = String.fromCharCode(65 + row);
            return (
              <div key={row} className="flex justify-between">
                <div className="flex space-x-1">
                  <div
                    className={`w-8 h-8 rounded text-xs flex items-center justify-center ${getSeatClass(getSeatStatus((row * 4 + 1).toString()))}`}
                    onClick={() => handleSeatClick((row * 4 + 1).toString())}
                  >
                    {row * 4 + 1}
                  </div>
                  <div
                    className={`w-8 h-8 rounded text-xs flex items-center justify-center ${getSeatClass(getSeatStatus((row * 4 + 2).toString()))}`}
                    onClick={() => handleSeatClick((row * 4 + 2).toString())}
                  >
                    {row * 4 + 2}
                  </div>
                </div>
                
                <div className="flex space-x-1">
                  <div
                    className={`w-8 h-8 rounded text-xs flex items-center justify-center ${getSeatClass(getSeatStatus((row * 4 + 3).toString()))}`}
                    onClick={() => handleSeatClick((row * 4 + 3).toString())}
                  >
                    {row * 4 + 3}
                  </div>
                  <div
                    className={`w-8 h-8 rounded text-xs flex items-center justify-center ${getSeatClass(getSeatStatus((row * 4 + 4).toString()))}`}
                    onClick={() => handleSeatClick((row * 4 + 4).toString())}
                  >
                    {row * 4 + 4}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SeatLayout;