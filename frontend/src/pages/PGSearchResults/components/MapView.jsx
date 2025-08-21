import React, { useState, useEffect } from 'react';

const MapView = ({ properties, onPropertySelect, onFavorite }) => {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [mapCenter, setMapCenter] = useState({ lat: 28.6139, lng: 77.2090 }); // Default to Delhi

  // In a real implementation, you would integrate with Google Maps or similar
  // For now, we'll create a simple placeholder with property markers

  const handlePropertyClick = (property) => {
    setSelectedProperty(property);
  };

  const handleCloseModal = () => {
    setSelectedProperty(null);
  };

  // Mock coordinates for demonstration
  const propertiesWithCoords = properties.map((property, index) => ({
    ...property,
    coordinates: {
      lat: mapCenter.lat + (Math.random() - 0.5) * 0.1,
      lng: mapCenter.lng + (Math.random() - 0.5) * 0.1
    }
  }));

  return (
    <div className="relative h-[600px] bg-card border border-border rounded-lg overflow-hidden">
      {/* Map Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Interactive Map View</h3>
          <p className="text-muted-foreground mb-4">
            Map integration would show {properties.length} properties in this area
          </p>
          <p className="text-sm text-muted-foreground">
            In a production environment, this would integrate with Google Maps, Mapbox, or similar mapping service.
          </p>
        </div>
      </div>

      {/* Property Markers (Mock) */}
      <div className="absolute inset-0 pointer-events-none">
        {propertiesWithCoords.slice(0, 10).map((property, index) => (
          <div
            key={property.id}
            className="absolute pointer-events-auto cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${20 + (index % 5) * 15}%`,
              top: `${20 + Math.floor(index / 5) * 15}%`
            }}
            onClick={() => handlePropertyClick(property)}
          >
            <div className="bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium shadow-lg hover:bg-primary/90 transition-colors">
              ₹{(property.rent_per_month / 1000).toFixed(0)}k
            </div>
          </div>
        ))}
      </div>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 space-y-2">
        <button className="w-10 h-10 bg-white border border-border rounded-md shadow-sm flex items-center justify-center hover:bg-muted transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
        <button className="w-10 h-10 bg-white border border-border rounded-md shadow-sm flex items-center justify-center hover:bg-muted transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
          </svg>
        </button>
      </div>

      {/* Property List Sidebar */}
      <div className="absolute left-4 top-4 bottom-4 w-80 bg-white border border-border rounded-lg shadow-lg overflow-hidden">
        <div className="p-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Properties ({properties.length})</h3>
        </div>
        <div className="overflow-y-auto max-h-full">
          {properties.map(property => (
            <div
              key={property.id}
              className="p-4 border-b border-border hover:bg-muted cursor-pointer transition-colors"
              onClick={() => handlePropertyClick(property)}
            >
              <div className="flex items-start space-x-3">
                <img
                  src={property.images?.[0]?.image_url || '/api/placeholder/60/60'}
                  alt={property.name}
                  className="w-16 h-16 object-cover rounded-md"
                  onError={(e) => {
                    e.target.src = '/api/placeholder/60/60';
                  }}
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground truncate">{property.name}</h4>
                  <p className="text-sm text-muted-foreground truncate">{property.address}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm font-semibold text-foreground">
                      ₹{property.rent_per_month?.toLocaleString('en-IN')}
                    </span>
                    {property.average_rating > 0 && (
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                        </svg>
                        <span className="text-xs text-muted-foreground">{property.average_rating}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Property Detail Modal */}
      {selectedProperty && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-lg w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-foreground">{selectedProperty.name}</h3>
                <button
                  onClick={handleCloseModal}
                  className="p-2 hover:bg-muted rounded-full transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <img
                src={selectedProperty.images?.[0]?.image_url || '/api/placeholder/400/250'}
                alt={selectedProperty.name}
                className="w-full h-48 object-cover rounded-lg mb-4"
                onError={(e) => {
                  e.target.src = '/api/placeholder/400/250';
                }}
              />

              <div className="space-y-4">
                <div>
                  <p className="text-muted-foreground">📍 {selectedProperty.address}, {selectedProperty.city}</p>
                  {selectedProperty.nearby_university && (
                    <p className="text-muted-foreground">🎓 Near {selectedProperty.nearby_university}</p>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-foreground">
                      ₹{selectedProperty.rent_per_month?.toLocaleString('en-IN')}
                    </span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  {selectedProperty.average_rating > 0 && (
                    <div className="flex items-center space-x-1">
                      <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                      </svg>
                      <span className="font-medium text-foreground">{selectedProperty.average_rating}</span>
                      <span className="text-muted-foreground">({selectedProperty.total_reviews} reviews)</span>
                    </div>
                  )}
                </div>

                {selectedProperty.amenities?.length > 0 && (
                  <div>
                    <h4 className="font-medium text-foreground mb-2">Amenities</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProperty.amenities.slice(0, 6).map((amenity, index) => (
                        <span key={index} className="px-2 py-1 bg-muted text-muted-foreground text-sm rounded-md">
                          {amenity.name || amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex space-x-3">
                  <button
                    onClick={() => onFavorite(selectedProperty.id)}
                    className={`flex-1 px-4 py-2 border border-border rounded-md hover:bg-muted transition-colors flex items-center justify-center space-x-2 ${
                      selectedProperty.isFavorited ? 'text-red-500 border-red-200' : ''
                    }`}
                  >
                    <svg className="w-5 h-5" fill={selectedProperty.isFavorited ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <span>{selectedProperty.isFavorited ? 'Favorited' : 'Add to Favorites'}</span>
                  </button>
                  <button
                    onClick={() => onPropertySelect(selectedProperty.id)}
                    className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapView;