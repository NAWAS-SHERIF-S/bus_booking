import React, { useState } from 'react';
import { FaBus, FaRoute, FaTicketAlt, FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { buses } from '../mockData/buses';
import { bookings } from '../mockData/bookings';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('buses');
  const [busData, setBusData] = useState(buses);
  const [showAddBus, setShowAddBus] = useState(false);

  const tabs = [
    { id: 'buses', label: 'Manage Buses', icon: FaBus },
    { id: 'routes', label: 'Manage Routes', icon: FaRoute },
    { id: 'bookings', label: 'View Bookings', icon: FaTicketAlt }
  ];

  const AddBusForm = () => {
    const [formData, setFormData] = useState({
      name: '', operator: '', from: '', to: '', departureTime: '',
      arrivalTime: '', price: '', busType: '', totalSeats: ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      const newBus = {
        ...formData,
        id: Date.now(),
        rating: 4.0,
        availableSeats: parseInt(formData.totalSeats),
        amenities: ['AC', 'Charging Point'],
        duration: '3h 30m',
        route: [formData.from, formData.to]
      };
      setBusData([...busData, newBus]);
      setShowAddBus(false);
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <h3 className="text-xl font-bold mb-4">Add New Bus</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Bus Name"
                className="border rounded-lg px-3 py-2"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Operator"
                className="border rounded-lg px-3 py-2"
                value={formData.operator}
                onChange={(e) => setFormData({...formData, operator: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="From City"
                className="border rounded-lg px-3 py-2"
                value={formData.from}
                onChange={(e) => setFormData({...formData, from: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="To City"
                className="border rounded-lg px-3 py-2"
                value={formData.to}
                onChange={(e) => setFormData({...formData, to: e.target.value})}
                required
              />
              <input
                type="time"
                placeholder="Departure Time"
                className="border rounded-lg px-3 py-2"
                value={formData.departureTime}
                onChange={(e) => setFormData({...formData, departureTime: e.target.value})}
                required
              />
              <input
                type="time"
                placeholder="Arrival Time"
                className="border rounded-lg px-3 py-2"
                value={formData.arrivalTime}
                onChange={(e) => setFormData({...formData, arrivalTime: e.target.value})}
                required
              />
              <input
                type="number"
                placeholder="Price"
                className="border rounded-lg px-3 py-2"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                required
              />
              <select
                className="border rounded-lg px-3 py-2"
                value={formData.busType}
                onChange={(e) => setFormData({...formData, busType: e.target.value})}
                required
              >
                <option value="">Select Bus Type</option>
                <option value="AC Sleeper">AC Sleeper</option>
                <option value="AC Semi Sleeper">AC Semi Sleeper</option>
                <option value="AC Seater">AC Seater</option>
                <option value="Non-AC Seater">Non-AC Seater</option>
              </select>
              <input
                type="number"
                placeholder="Total Seats"
                className="border rounded-lg px-3 py-2"
                value={formData.totalSeats}
                onChange={(e) => setFormData({...formData, totalSeats: e.target.value})}
                required
              />
            </div>
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700"
              >
                Add Bus
              </button>
              <button
                type="button"
                onClick={() => setShowAddBus(false)}
                className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const BusesTab = () => (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Buses</h2>
        <button
          onClick={() => setShowAddBus(true)}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center gap-2"
        >
          <FaPlus /> Add New Bus
        </button>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bus Details</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Route</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Timing</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {busData.map((bus) => (
              <tr key={bus.id}>
                <td className="px-6 py-4">
                  <div>
                    <div className="font-medium">{bus.name}</div>
                    <div className="text-sm text-gray-500">{bus.operator}</div>
                    <div className="text-sm text-gray-500">{bus.busType}</div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm">{bus.from} → {bus.to}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm">{bus.departureTime} - {bus.arrivalTime}</div>
                  <div className="text-sm text-gray-500">{bus.duration}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="font-medium">₹{bus.price}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="text-blue-600 hover:text-blue-800">
                      <FaEdit />
                    </button>
                    <button className="text-red-600 hover:text-red-800">
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const BookingsTab = () => (
    <div>
      <h2 className="text-2xl font-bold mb-6">View Bookings</h2>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Booking ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Passenger</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Route</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td className="px-6 py-4 font-medium">#{booking.id}</td>
                <td className="px-6 py-4">{booking.passengerName}</td>
                <td className="px-6 py-4">{booking.from} → {booking.to}</td>
                <td className="px-6 py-4">{booking.date}</td>
                <td className="px-6 py-4">₹{booking.amount}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                    booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {booking.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex space-x-8">
          <div className="w-64">
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-red-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <tab.icon />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex-1">
            {activeTab === 'buses' && <BusesTab />}
            {activeTab === 'bookings' && <BookingsTab />}
          </div>
        </div>
      </div>

      {showAddBus && <AddBusForm />}
    </div>
  );
};

export default AdminDashboard;