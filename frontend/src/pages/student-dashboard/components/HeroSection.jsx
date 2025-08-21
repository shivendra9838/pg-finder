import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const HeroSection = ({ user, onLocationSearch }) => {
  const [searchLocation, setSearchLocation] = useState('');
  const [isLocationLoading, setIsLocationLoading] = useState(false);
  const navigate = useNavigate();

  const handleLocationSearch = () => {
    if (searchLocation?.trim()) {
      // Navigate to search results page with query parameters
      navigate(`/search?q=${encodeURIComponent(searchLocation.trim())}&city=${encodeURIComponent(searchLocation.trim())}`);
    }
  };

  const handleFindNearMe = () => {
    setIsLocationLoading(true);
    // Simulate location detection
    setTimeout(() => {
      setIsLocationLoading(false);
      onLocationSearch('Current Location');
    }, 2000);
  };

  const popularLocations = [
    "Koramangala, Bangalore",
    "Powai, Mumbai", 
    "Connaught Place, Delhi",
    "Anna Nagar, Chennai"
  ];

  return (
    <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl p-6 mb-6">
      <div className="text-center mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          Find Your Perfect PG
        </h1>
        <p className="text-muted-foreground">
          Discover comfortable accommodations near your university
        </p>
      </div>
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Enter location, university, or area"
              value={searchLocation}
              onChange={(e) => setSearchLocation(e?.target?.value)}
              className="w-full"
              onKeyPress={(e) => e?.key === 'Enter' && handleLocationSearch()}
            />
          </div>
          <Button
            variant="default"
            onClick={handleLocationSearch}
            iconName="Search"
            iconPosition="left"
            className="sm:w-auto"
          >
            Search PGs
          </Button>
        </div>

        <div className="flex justify-center">
          <Button
            variant="outline"
            onClick={handleFindNearMe}
            loading={isLocationLoading}
            iconName="MapPin"
            iconPosition="left"
            size="sm"
          >
            Find PGs Near Me
          </Button>
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          {popularLocations?.map((location, index) => (
            <button
              key={index}
              onClick={() => {
                setSearchLocation(location);
                onLocationSearch(location);
              }}
              className="px-3 py-1 text-sm bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground rounded-full transition-colors duration-200"
            >
              {location}
            </button>
          ))}
        </div>
      </div>
      {user && (
        <div className="mt-6 p-4 bg-card rounded-lg border border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-medium">
                {user?.name?.charAt(0)?.toUpperCase()}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                Welcome back, {user?.name}!
              </p>
              <p className="text-xs text-muted-foreground">
                Continue your PG search
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroSection;