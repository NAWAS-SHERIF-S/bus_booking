# Development Guide

## 🚀 Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open browser**
   Navigate to `http://localhost:5173`

## 🧪 Testing the Application

### User Flow Testing
1. **Home Page**: Visit `/` to see the landing page with search form
2. **Search**: Enter "Mumbai" to "Pune" and select a date
3. **Results**: View available buses with filters and sorting
4. **Seat Selection**: Click "Select Seats" on any bus
5. **Booking**: Fill passenger details and proceed to payment
6. **Dashboard**: Login and view booking history

### Admin Flow Testing
1. **Login**: Use admin credentials (admin@example.com / admin123)
2. **Dashboard**: Access `/admin` to manage buses and view bookings
3. **Add Bus**: Test the "Add New Bus" functionality
4. **View Data**: Check booking management and bus listings

### Demo Credentials
- **User**: user@example.com / password123
- **Admin**: admin@example.com / admin123

## 🎨 Styling Guidelines

### Tailwind CSS Classes
- Primary Color: `bg-red-600`, `text-red-600`
- Secondary: `bg-gray-100`, `text-gray-600`
- Success: `bg-green-600`, `text-green-600`
- Warning: `bg-yellow-600`, `text-yellow-600`

### Component Structure
```jsx
// Standard component structure
const ComponentName = () => {
  const [state, setState] = useState(initialValue);
  
  const handleAction = () => {
    // Action logic
  };

  return (
    <div className="container mx-auto px-4">
      {/* Component content */}
    </div>
  );
};
```

## 📁 Adding New Features

### 1. New Page
```bash
# Create new page component
touch src/pages/NewPage.jsx

# Add route in App.jsx
<Route path="/new-page" element={<NewPage />} />
```

### 2. New Component
```bash
# Create in appropriate folder
touch src/components/common/NewComponent.jsx
```

### 3. New Mock Data
```bash
# Add to existing or create new mock file
# Update src/mockData/
```

## 🔧 Build & Deploy

### Development Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deployment Options
- **Vercel**: Connect GitHub repo for auto-deployment
- **Netlify**: Drag & drop `dist/` folder
- **GitHub Pages**: Use GitHub Actions for deployment

## 🐛 Common Issues

### 1. Tailwind Styles Not Loading
- Check `tailwind.config.js` content paths
- Ensure `@tailwind` directives in `index.css`
- Restart dev server

### 2. React Router Issues
- Ensure `BrowserRouter` wraps the app
- Check route paths for typos
- Use `Link` instead of `<a>` tags

### 3. Component Import Errors
- Check file paths and extensions
- Ensure proper export/import syntax
- Verify component names match file names

## 📊 Performance Tips

1. **Code Splitting**: Use React.lazy() for large components
2. **Image Optimization**: Compress images and use WebP format
3. **Bundle Analysis**: Use `npm run build` and analyze bundle size
4. **Memoization**: Use React.memo() for expensive components

## 🔒 Security Considerations

1. **Input Validation**: Always validate form inputs
2. **XSS Prevention**: Sanitize user inputs
3. **Authentication**: Implement proper token management
4. **HTTPS**: Always use HTTPS in production

## 📱 Mobile Responsiveness

- Test on multiple screen sizes
- Use Tailwind responsive prefixes (`sm:`, `md:`, `lg:`)
- Ensure touch-friendly button sizes (min 44px)
- Test form inputs on mobile devices

## 🎯 Next Steps

1. **Backend Integration**: Connect to real API endpoints
2. **Database**: Implement user and booking persistence  
3. **Payment Gateway**: Integrate real payment processing
4. **Push Notifications**: Add booking confirmations
5. **PWA**: Make it a Progressive Web App
6. **Testing**: Add unit and integration tests