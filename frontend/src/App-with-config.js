import React from 'react';
import { ConfigProvider } from './hooks/useConfig';
import LocationContext from './context/LocationContext';
import LocationSelector from './pages/LocationSelector';
import MainDashboard from './pages/MainDashboard';
import './App.css';

function AppContent() {
  const [selectedLocation, setSelectedLocation] = React.useState(null);
  const [locations, setLocations] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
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
    <LocationContext.Provider value={{ selectedLocation, locations, onChangeLocation: handleChangeLocation }}>
      <>
        {
          selectedLocation ? (
            <MainDashboard />
          ) : (
            <LocationSelector 
              locations={locations} 
              onSelectLocation={handleLocationSelect}
            />
          )
        }
      </>
    </LocationContext.Provider>
  );
}

function App() {
  return (
    <ConfigProvider>
      <AppContent />
    </ConfigProvider>
  );
}

export default App;
