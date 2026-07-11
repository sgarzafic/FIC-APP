import React from 'react';

const LocationContext = React.createContext({
  selectedLocation: null,
  locations: [],
  onChangeLocation: () => {}
});

export default LocationContext;
