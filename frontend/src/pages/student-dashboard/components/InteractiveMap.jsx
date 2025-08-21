import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InteractiveMap = ({ selectedUniversity, nearbyPGs, onPGSelect }) => {
  const [isMapExpanded, setIsMapExpanded] = useState(false);

  // Mock coordinates for demonstration
  const universityCoords = {
    lat: 12.9716,
    lng: 77.5946
  };

  const handlePGMarkerClick = (pg) => {
    onPGSelect(pg);
  };

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">
          PGs Near {selectedUniversity || 'Your University'}
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsMapExpanded(!isMapExpanded)}
          iconName={isMapExpanded ? "Minimize2" : "Maximize2"}
          iconPosition="left"
        >
          {isMapExpanded ? "Minimize" : "Expand"}
        </Button>
      </div>
      <div className={`bg-card border border-border rounded-lg overflow-hidden transition-all duration-300 ${
        isMapExpanded ? 'h-96' : 'h-64'
      }`}>
        <div className="relative w-full h-full">
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title={selectedUniversity || 'University Location'}
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${universityCoords?.lat},${universityCoords?.lng}&z=14&output=embed`}
            className="w-full h-full"
          />
          
          {/* Overlay with PG markers simulation */}
          <div className="absolute inset-0 pointer-events-none">
            {nearbyPGs?.slice(0, 5)?.map((pg, index) => (
              <div
                key={pg?.id}
                className="absolute pointer-events-auto"
                style={{
                  top: `${20 + (index * 15)}%`,
                  left: `${30 + (index * 10)}%`
                }}
              >
                <button
                  onClick={() => handlePGMarkerClick(pg)}
                  className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200"
                  title={pg?.name}
                >
                  <Icon name="Home" size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-sm text-muted-foreground">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <span>PG Locations</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="GraduationCap" size={14} />
            <span>University</span>
          </div>
        </div>
        <span>{nearbyPGs?.length || 0} PGs found</span>
      </div>
    </div>
  );
};

export default InteractiveMap;