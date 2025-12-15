import api from './api';

export const adminService = {
  // Bus management
  getAllBuses: async () => {
    const response = await api.get('/admin/buses');
    return response.data;
  },

  addBus: async (busData) => {
    const response = await api.post('/admin/buses', busData);
    return response.data;
  },

  updateBus: async (busId, busData) => {
    const response = await api.put(`/admin/buses/${busId}`, busData);
    return response.data;
  },

  deleteBus: async (busId) => {
    const response = await api.delete(`/admin/buses/${busId}`);
    return response.data;
  },

  // Route management
  getAllRoutes: async () => {
    const response = await api.get('/admin/routes');
    return response.data;
  },

  addRoute: async (routeData) => {
    const response = await api.post('/admin/routes', routeData);
    return response.data;
  },

  updateRoute: async (routeId, routeData) => {
    const response = await api.put(`/admin/routes/${routeId}`, routeData);
    return response.data;
  },

  deleteRoute: async (routeId) => {
    const response = await api.delete(`/admin/routes/${routeId}`);
    return response.data;
  },

  // Seat layout management
  createSeatLayout: async (layoutData) => {
    const response = await api.post('/admin/seat-layouts', layoutData);
    return response.data;
  },

  updateSeatLayout: async (busId, layoutData) => {
    const response = await api.put(`/admin/seat-layouts/${busId}`, layoutData);
    return response.data;
  },

  // Booking management
  getAllBookings: async () => {
    const response = await api.get('/admin/bookings');
    return response.data;
  },

  // Statistics
  getStats: async () => {
    const response = await api.get('/admin/stats');
    return response.data;
  },

  // User management
  getAllUsers: async () => {
    const response = await api.get('/admin/users');
    return response.data;
  },

  updateUserStatus: async (userId, statusData) => {
    const response = await api.put(`/admin/users/${userId}`, statusData);
    return response.data;
  }
};