import React from 'react';
import './LocationSelector.css';

function LocationSelector({ locations, onSelectLocation }) {
  return (
    <div className="location-selector-container">
      <div className="location-selector-content">
        <h1 className="location-selector-title">Select Your Location</h1>
        <p className="location-selector-subtitle">Choose where you are stationed</p>
        
        <div className="location-grid">
          {locations.map((location) => (
            <button
              key={location.id}
              className="location-button"
              onClick={() => onSelectLocation(location)}
            >
              <div className="location-button-text">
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
