const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const users = [];

const placeData = [
  {
    id: 1,
    category: 'Beaches',
    name: 'Goa Sunset Beach',
    location: 'Goa',
    rating: 4.8,
    description: 'Golden sands, beachside cafés and vibrant nightlife.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    video: 'https://www.youtube.com/embed/4zgikj1L4oA'
  },
  {
    id: 2,
    category: 'Temples',
    name: 'Varanasi Ganga Temple',
    location: 'Varanasi',
    rating: 4.7,
    description: 'Spiritual heart of India with ancient ghats and temples.',
    image: 'https://images.unsplash.com/photo-1564501049416-5c4f0abf44e5?auto=format&fit=crop&w=800&q=80',
    video: 'https://www.youtube.com/embed/7Z7Q2v3Ubqk'
  },
  {
    id: 3,
    category: 'Hill Stations',
    name: 'Manali Valley',
    location: 'Himachal Pradesh',
    rating: 4.9,
    description: 'Snow-capped peaks, lush valleys and adventure trails.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
    video: 'https://www.youtube.com/embed/8Zxj9rVLiZY'
  },
  {
    id: 4,
    category: 'Heritage',
    name: 'Jaipur Pink City',
    location: 'Rajasthan',
    rating: 4.6,
    description: 'Majestic palaces, forts and cultural heritage.',
    image: 'https://images.unsplash.com/photo-1522293914938-a208a02e6b52?auto=format&fit=crop&w=800&q=80',
    video: 'https://www.youtube.com/embed/EaPIuU8vQ6k'
  },
  {
    id: 5,
    category: 'Adventure',
    name: 'Rishikesh Rapids',
    location: 'Uttarakhand',
    rating: 4.8,
    description: 'White-water rafting, yoga retreats and thrilling river sports.',
    image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80',
    video: 'https://www.youtube.com/embed/OShO1hA5cMo'
  }
];

app.get('/places', (req, res) => {
  res.json({ success: true, places: placeData });
});

app.post('/login', (req, res) => {
  const user = req.body;
  if (!user.fullName || !user.email) {
    return res.status(400).json({ success: false, message: 'Full Name and Email are required.' });
  }

  const savedUser = {
    id: users.length + 1,
    ...user,
    createdAt: new Date().toISOString()
  };
  users.push(savedUser);
  res.json({ success: true, message: 'Login Successful', user: savedUser, totalUsers: users.length });
});

app.post('/plan', (req, res) => {
  const { source, destination, budget, travelMode, startDate, endDate, interests } = req.body;

  const budgetMultiplier = budget === 'high' ? 1.6 : budget === 'medium' ? 1.2 : 0.9;
  const days = Math.max(1, Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)) + 1);
  const baseRate = 2500;
  const estimatedCost = Math.round(baseRate * days * budgetMultiplier);

  const hotelOptions = {
    low: ['Lotus Stay', 'Cozy Inn', 'Budget Dwell'],
    medium: ['Blue Horizon', 'Heritage Suites', 'City Comfort'],
    high: ['Grand Panorama', 'Royal Residency', 'Azure Luxe']
  };

  const foodOptions = {
    Beaches: ['Seafood platter', 'Beachside chaat', 'Coconut water'],
    Temples: ['Local thali', 'Sweet jalebi', 'Herbal tea'],
    'Hill Stations': ['Hot pakoras', 'Mountain stew', 'Fresh apple cider'],
    Heritage: ['Traditional curry', 'Rajasthani dal', 'Street desserts'],
    Adventure: ['Protein bowls', 'Energy bars', 'Grilled wraps']
  };

  const weatherOptions = ['Sunny', 'Partly Cloudy', 'Light Showers', 'Cool Breeze', 'Warm & Bright'];
  const alertOptions = [
    'Carry a reusable water bottle.',
    'Stay hydrated in warm weather.',
    'Keep an eye on foggy mountain roads.',
    'Note local holiday crowds on weekends.',
    'Follow safety signs during river activities.'
  ];

  const itinerary = [];
  for (let i = 1; i <= Math.min(days, 5); i += 1) {
    itinerary.push({
      day: i,
      activities: [`Arrival and local welcome tour`, `Explore ${destination} landmarks`, `Dinner at a local favorite in ${destination}`].slice(0, 3)
    });
  }

  const response = {
    success: true,
    plan: {
      source,
      destination,
      travelMode,
      budget,
      days,
      estimatedCost,
      hotels: hotelOptions[budget] || hotelOptions.medium,
      food: foodOptions[interests] || ['Street snacks', 'Local specialities', 'Recommended cafe'],
      weather: {
        destination,
        forecast: weatherOptions[Math.floor(Math.random() * weatherOptions.length)],
        temperature: `${20 + Math.floor(Math.random() * 12)}°C`
      },
      alerts: alertOptions.sort(() => 0.5 - Math.random()).slice(0, 2),
      itinerary
    }
  };

  res.json(response);
});

app.get('/status', (req, res) => {
  res.json({ success: true, status: 'SmartVoyage India API is running', users: users.length });
});

app.listen(PORT, () => {
  console.log(`SmartVoyage India backend running on http://localhost:${PORT}`);
});
