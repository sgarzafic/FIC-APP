import React, { useState, useContext, useEffect } from 'react';
import { useBranding, useConfigValue } from '../hooks/useConfig';
import LocationContext from '../context/LocationContext';
import VisitorList from '../components/VisitorList';
import SignInForm from '../components/SignInForm';
import ExportReport from '../components/ExportReport';
import './MainDashboard.css';

function MainDashboard() {
  const { selectedLocation, onChangeLocation } = useContext(LocationContext);
  const [visitors, setVisitors] = useState([]);
  const [showSignInForm, setShowSignInForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]);
  
  const branding = useBranding();
  const refreshInterval = useConfigValue('settings.ui.refreshInterval', 30000);
  const apiBaseURL = useConfigValue('api.baseURL', process.env.REACT_APP_API_URL);

  useEffect(() => {
    if (selectedLocation) {
      fetchVisitors();
      // Refresh visitors at configured interval
      const interval = setInterval(fetchVisitors, refreshInterval);
      return () => clearInterval(interval);
    }
  }, [selectedLocation, currentDate, refreshInterval]);

  const fetchVisitors = async () => {
    try {
      const response = await fetch(
        `${apiBaseURL}/visitors?location_id=${selectedLocation.id}&date=${currentDate}`
      );
      const data = await response.json();
      setVisitors(data);
    } catch (error) {
      console.error('Error fetching visitors:', error);
    }
  };

  const handleSignInSuccess = () => {
    setShowSignInForm(false);
    fetchVisitors();
  };

  const handleSignOut = async (visitorId) => {
    try {
      setLoading(true);
      const response = await fetch(
        `${apiBaseURL}/visitors/${visitorId}/sign-out`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ signed_out_by: 1 })
        }
      );
      if (response.ok) {
        fetchVisitors();
      }
    } catch (error) {
      console.error('Error signing out visitor:', error);
    } finally {
      setLoading(false);
    }
  };

  const currentVisitors = visitors.filter(v => !v.is_checked_out);
  const checkedOut = visitors.filter(v => v.is_checked_out);

  const headerGradient = {
    background: `linear-gradient(135deg, ${branding.primaryColor} 0%, ${branding.secondaryColor} 100%)`
  };

  return (
    <div className="main-dashboard">
      <header className="dashboard-header" style={headerGradient}>
        <div className="header-location">
          <h1>{selectedLocation.name}</h1>
          <p className="location-description">{selectedLocation.description}</p>
        </div>
        <button className="change-location-btn" onClick={onChangeLocation}>
          Change Location
        </button>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <div className="section-controls">
            <h2>Current Visitors: {currentVisitors.length}</h2>
            <button 
              className="btn-sign-in"
              onClick={() => setShowSignInForm(!showSignInForm)}
              style={{ backgroundColor: branding.primaryColor }}
            >
              {showSignInForm ? 'Cancel' : '+ Sign In Visitor'}
            </button>
          </div>

          {showSignInForm && (
            <SignInForm 
              locationId={selectedLocation.id}
              onSuccess={handleSignInSuccess}
              onCancel={() => setShowSignInForm(false)}
            />
          )}

          <VisitorList 
            visitors={currentVisitors}
            onSignOut={handleSignOut}
            loading={loading}
          />
        </div>

        <div className="dashboard-section">
          <ExportReport 
            locationId={selectedLocation.id}
            locationName={selectedLocation.name}
            date={currentDate}
          />

          {checkedOut.length > 0 && (
            <div className="checked-out-section">
              <h3>Checked Out Today ({checkedOut.length})</h3>
              <div className="checked-out-list">
                {checkedOut.map(visitor => (
                  <div key={visitor.id} className="checked-out-item">
                    <span>{visitor.first_name} {visitor.last_name}</span>
                    <span className="checkout-time">
                      {new Date(visitor.sign_out_time).toLocaleTimeString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MainDashboard;
