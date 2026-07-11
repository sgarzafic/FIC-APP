import React from 'react';
import { useBranding } from '../hooks/useConfig';
import './LocationSelector.css';

function LocationSelector({ locations, onSelectLocation }) {
  const branding = useBranding();

  // Use branding colors from config
  const gradientStyle = {
    background: `linear-gradient(135deg, ${branding.primaryColor} 0%, ${branding.secondaryColor} 100%)`
  };

  return (
    <div className="location-selector-container" style={gradientStyle}>
      <div className="location-selector-content">
        <h1 className="location-selector-title">Select Your Location</h1>
        <p className="location-selector-subtitle">Choose where you are stationed</p>
        
        <div className="location-grid">
          {locations.map((location) => (
            <button
              key={location.id}
              className="location-button"
              onClick={() => onSelectLocation(location)}
              style={{
                '--primary-color': branding.primaryColor,
                '--card-bg': branding.cardBackground,
                '--text-primary': branding.textPrimary
              }}
            >
              <div className="location-button-text">
                <div className="location-button-icon">{location.icon}</div>
                <div className="location-button-name">{location.name}</div>
                {location.description && (
                  <div className="location-button-description">{location.description}</div>
                )}
              </div>
              <div className="location-button-arrow">→</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LocationSelector;
