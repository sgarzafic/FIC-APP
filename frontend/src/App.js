import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LocationContext from './context/LocationContext';
import LocationSelector from './pages/LocationSelector';
import MainDashboard from './pages/MainDashboard';
import './App.css';

function App() {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch locations on app load
    fetchLocations();
    
    // Load previously selected location from localStorage
    const saved = localStorage.getItem('selectedLocation');
    if (saved) {
      setSelectedLocation(JSON.parse(saved));
    }
  }, []);

  const fetchLocations = async () => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/locations`);
      const data = await response.json();
      setLocations(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching locations:', error);
      setLoading(false);
    }
  };

  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
    // Save to localStorage to persist during session
    localStorage.setItem('selectedLocation', JSON.stringify(location));
  };

  const handleChangeLocation = () => {
    setSelectedLocation(null);
    localStorage.removeItem('selectedLocation');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <Router>
      <LocationContext.Provider value={{ selectedLocation, locations, onChangeLocation: handleChangeLocation }}>
        <Routes>
          <Route 
            path="/" 
            element={
              selectedLocation ? (
                <MainDashboard />
              ) : (
                <LocationSelector 
                  locations={locations} 
                  onSelectLocation={handleLocationSelect}
                />
              )
            } 
          />
        </Routes>
      </LocationContext.Provider>
    </Router>
  );
}

export default App;
