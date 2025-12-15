// Mock users database
const mockUsers = [
  {
    id: 1,
    name: 'Demo User',
    email: 'user@example.com',
    phone: '1234567890',
    password: 'password123',
    role: 'user'
  },
  {
    id: 2,
    name: 'Admin User',
    email: 'admin@example.com',
    phone: '0987654321',
    password: 'admin123',
    role: 'admin'
  }
];

// Generate mock token
const generateToken = () => {
  return 'mock_token_' + Math.random().toString(36).substr(2, 9);
};

export const authService = {
  // Register user
  register: async (userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Check if user already exists
        const existingUser = mockUsers.find(user => user.email === userData.email);
        if (existingUser) {
          reject({
            response: {
              data: {
                success: false,
                message: 'User already exists with this email'
              }
            }
          });
          return;
        }

        // Create new user
        const newUser = {
          id: mockUsers.length + 1,
          name: userData.name,
          email: userData.email,
          phone: userData.phone,
          role: 'user'
        };

        // Add to mock database
        mockUsers.push({ ...newUser, password: userData.password });

        const token = generateToken();
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(newUser));

        resolve({
          success: true,
          message: 'Registration successful',
          user: newUser,
          token: token
        });
      }, 1000); // Simulate network delay
    });
  },

  // Login user
  login: async (credentials) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = mockUsers.find(
          u => u.email === credentials.email && u.password === credentials.password && u.role === 'user'
        );

        if (user) {
          const token = generateToken();
          const userWithoutPassword = { ...user };
          delete userWithoutPassword.password;

          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(userWithoutPassword));

          resolve({
            success: true,
            message: 'Login successful',
            user: userWithoutPassword,
            token: token
          });
        } else {
          reject({
            response: {
              data: {
                success: false,
                message: 'Invalid email or password'
              }
            }
          });
        }
      }, 1000);
    });
  },

  // Admin login
  adminLogin: async (credentials) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const admin = mockUsers.find(
          u => u.email === credentials.email && u.password === credentials.password && u.role === 'admin'
        );

        if (admin) {
          const token = generateToken();
          const adminWithoutPassword = { ...admin };
          delete adminWithoutPassword.password;

          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(adminWithoutPassword));

          resolve({
            success: true,
            message: 'Admin login successful',
            user: adminWithoutPassword,
            token: token
          });
        } else {
          reject({
            response: {
              data: {
                success: false,
                message: 'Invalid admin credentials'
              }
            }
          });
        }
      }, 1000);
    });
  },

  // Get current user
  getMe: async () => {
    return new Promise((resolve) => {
      const user = authService.getCurrentUser();
      resolve({
        success: true,
        user: user
      });
    });
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Get current user from localStorage
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  // Check if user is admin
  isAdmin: () => {
    const user = authService.getCurrentUser();
    return user?.role === 'admin';
  }
};