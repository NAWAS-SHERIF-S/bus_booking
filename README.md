# Bus Travel Booking System

A modern, production-level frontend for a Bus Travel Booking System built with React + Vite, similar to RedBus.

## 🚀 Features

### User Features
- **Search & Book Buses**: Search buses between cities with date selection
- **Interactive Seat Selection**: Visual seat layout with real-time availability
- **User Authentication**: Login/Register with role-based access (User/Admin)
- **Booking Management**: View booking history and trip details
- **Payment Integration**: Multiple payment methods UI
- **Responsive Design**: Mobile-first responsive design

### Admin Features
- **Bus Management**: Add, edit, and delete bus information
- **Route Management**: Manage bus routes and schedules
- **Booking Overview**: View all bookings and their status
- **Dashboard Analytics**: Overview of bookings and revenue

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Icons**: React Icons
- **State Management**: React Hooks (useState, useEffect)
- **Data**: Mock JSON data (no backend required)

## 📁 Project Structure

```
src/
├── components/           # Reusable components
│   ├── common/          # Header, Footer, SearchForm
│   ├── bus/             # BusCard, SeatLayout
│   └── booking/         # Booking related components
├── pages/               # Page components
│   ├── Home.jsx         # Landing page with hero section
│   ├── Login.jsx        # User/Admin login
│   ├── Register.jsx     # User registration
│   ├── SearchResults.jsx # Bus search results with filters
│   ├── SeatSelection.jsx # Interactive seat selection
│   ├── BookingSummary.jsx # Booking confirmation
│   ├── Payment.jsx      # Payment interface
│   ├── UserDashboard.jsx # User booking history
│   └── AdminDashboard.jsx # Admin management panel
├── layouts/             # Layout components
│   └── MainLayout.jsx   # Main app layout
├── mockData/            # Mock JSON data
│   ├── buses.js         # Bus information
│   └── bookings.js      # Booking data
├── utils/               # Utility functions
│   ├── auth.js          # Authentication helpers
│   └── dateUtils.js     # Date formatting utilities
└── assets/              # Static assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bus-booking-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 🎨 UI/UX Features

- **Modern Design**: Clean, RedBus-inspired interface
- **Responsive Layout**: Works seamlessly on mobile and desktop
- **Interactive Elements**: Hover effects, smooth transitions
- **Visual Feedback**: Loading states, form validation
- **Accessibility**: Proper ARIA labels and keyboard navigation

## 🔐 Authentication

The app supports role-based authentication:

- **User Role**: Can search buses, book tickets, view bookings
- **Admin Role**: Can manage buses, routes, and view all bookings

### Demo Credentials

**User Login:**
- Email: user@example.com
- Password: password123

**Admin Login:**
- Email: admin@example.com  
- Password: admin123

## 📱 Pages Overview

### 1. Landing Page (`/`)
- Hero section with search form
- Featured routes and offers
- Call-to-action buttons

### 2. Search Results (`/search`)
- List of available buses
- Filters (price, departure time, bus type, rating)
- Sorting options
- Bus details and amenities

### 3. Seat Selection (`/seat-selection/:busId`)
- Interactive seat layout
- Visual seat status (available, selected, booked)
- Seat pricing information
- Passenger details form

### 4. Booking Summary (`/booking-summary`)
- Trip details confirmation
- Passenger information
- Fare breakdown
- Terms and conditions

### 5. Payment (`/payment`)
- Multiple payment methods
- Secure payment form UI
- Booking confirmation

### 6. User Dashboard (`/dashboard`)
- Booking history
- Trip details
- Cancellation options

### 7. Admin Dashboard (`/admin`)
- Bus management
- Route management  
- Booking overview
- Analytics dashboard

## 🎯 Key Components

### BusCard
Displays bus information with amenities, pricing, and booking options.

### SeatLayout
Interactive seat selection component with visual seat status indicators.

### SearchForm
Reusable search form for finding buses between cities.

### Header
Navigation component with authentication status and role-based menu items.

## 📊 Mock Data

The application uses comprehensive mock data including:

- **Buses**: 5+ sample buses with different operators and amenities
- **Routes**: Popular Indian city routes
- **Bookings**: Sample booking history for demonstration
- **Seat Layouts**: Different bus configurations (sleeper, semi-sleeper, seater)

## 🔧 Customization

### Adding New Routes
Edit `src/mockData/buses.js` to add new bus routes and operators.

### Styling
The app uses Tailwind CSS. Customize the design by:
- Modifying `tailwind.config.js`
- Updating component styles
- Adding custom CSS in `src/index.css`

### Adding Features
- Create new components in appropriate folders
- Add routes in `src/App.jsx`
- Update mock data as needed

## 🚀 Deployment

### Vercel
```bash
npm run build
# Deploy the dist/ folder to Vercel
```

### Netlify
```bash
npm run build
# Deploy the dist/ folder to Netlify
```

### GitHub Pages
```bash
npm run build
# Deploy the dist/ folder to GitHub Pages
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🎉 Acknowledgments

- Inspired by RedBus design and functionality
- Built with modern React best practices
- Responsive design principles
- Accessibility guidelines

---

**Note**: This is a frontend-only application using mock data. For a complete solution, integrate with a backend API and database.