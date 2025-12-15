export const buses = [
  {
    id: 1,
    name: "Volvo Multi-Axle",
    operator: "KPN Travels",
    from: "Chennai",
    to: "Coimbatore",
    departureTime: "06:00",
    arrivalTime: "12:30",
    duration: "6h 30m",
    price: 650,
    rating: 4.2,
    amenities: ["AC", "WiFi", "Charging Point", "Water Bottle"],
    busType: "AC Sleeper",
    availableSeats: 28,
    totalSeats: 40,
    route: ["Chennai", "Salem", "Erode", "Coimbatore"]
  },
  {
    id: 2,
    name: "Scania Multi-Axle",
    operator: "Parveen Travels",
    from: "Chennai",
    to: "Madurai",
    departureTime: "08:15",
    arrivalTime: "16:45",
    duration: "8h 30m",
    price: 750,
    rating: 4.5,
    amenities: ["AC", "WiFi", "Charging Point", "Blanket", "Pillow"],
    busType: "AC Sleeper",
    availableSeats: 15,
    totalSeats: 40,
    route: ["Chennai", "Villupuram", "Trichy", "Madurai"]
  },
  {
    id: 3,
    name: "Mercedes Multi-Axle",
    operator: "SRS Travels",
    from: "Coimbatore",
    to: "Tirunelveli",
    departureTime: "10:30",
    arrivalTime: "18:00",
    duration: "7h 30m",
    price: 580,
    rating: 4.0,
    amenities: ["AC", "Charging Point", "Water Bottle"],
    busType: "AC Semi Sleeper",
    availableSeats: 32,
    totalSeats: 45,
    route: ["Coimbatore", "Palani", "Madurai", "Tirunelveli"]
  },
  {
    id: 4,
    name: "Ashok Leyland",
    operator: "Setc Travels",
    from: "Trichy",
    to: "Thanjavur",
    departureTime: "14:00",
    arrivalTime: "16:30",
    duration: "2h 30m",
    price: 220,
    rating: 3.8,
    amenities: ["AC", "Water Bottle"],
    busType: "AC Seater",
    availableSeats: 25,
    totalSeats: 50,
    route: ["Trichy", "Thanjavur"]
  },
  {
    id: 5,
    name: "Tata Multi-Axle",
    operator: "Kumaran Travels",
    from: "Chennai",
    to: "Kanyakumari",
    departureTime: "22:30",
    arrivalTime: "08:00",
    duration: "9h 30m",
    price: 850,
    rating: 4.3,
    amenities: ["AC", "WiFi", "Charging Point", "Blanket", "Pillow", "Water Bottle"],
    busType: "AC Sleeper",
    availableSeats: 18,
    totalSeats: 40,
    route: ["Chennai", "Villupuram", "Trichy", "Madurai", "Tirunelveli", "Kanyakumari"]
  }
];

export const routes = [
  { from: "Chennai", to: "Coimbatore" },
  { from: "Chennai", to: "Madurai" },
  { from: "Chennai", to: "Trichy" },
  { from: "Coimbatore", to: "Tirunelveli" },
  { from: "Madurai", to: "Kanyakumari" },
  { from: "Salem", to: "Erode" },
  { from: "Vellore", to: "Tiruvannamalai" },
  { from: "Thanjavur", to: "Kumbakonam" }
];

export const cities = [
  "Chennai", "Coimbatore", "Madurai", "Trichy", "Salem", "Erode", 
  "Tirunelveli", "Kanyakumari", "Thanjavur", "Vellore", "Tiruvannamalai", 
  "Kumbakonam", "Villupuram", "Palani", "Dindigul", "Karur", "Namakkal", "Dharmapuri"
];