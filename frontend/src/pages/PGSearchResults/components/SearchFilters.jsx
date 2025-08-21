import React, { useState, useEffect } from 'react';
import PGService from '../../../services/pgService';

const SearchFilters = ({ filters, onFilterChange, onClearFilters }) => {
  const [amenities, setAmenities] = useState([]);
  const [isLoadingAmenities, setIsLoadingAmenities] = useState(false);

  useEffect(() => {
    loadAmenities();
  }, []);

  const loadAmenities = async () => {
    setIsLoadingAmenities(true);
    try {
      const amenitiesData = await PGService.getAmenities();
      setAmenities(amenitiesData);
    } catch (error) {
      console.error('Failed to load amenities:', error);
    } finally {
      setIsLoadingAmenities(false);
    }
  };

  const handleFilterChange = (key, value) => {
    onFilterChange({ [key]: value });
  };

  const handleAmenityToggle = (amenityId) => {
    const currentAmenities = filters.amenities || [];
    const updatedAmenities = currentAmenities.includes(amenityId)
      ? currentAmenities.filter(id => id !== amenityId)
      : [...currentAmenities, amenityId];
    
    onFilterChange({ amenities: updatedAmenities });
  };

  const propertyTypes = [
    { value: 'boys', label: 'Boys PG' },
    { value: 'girls', label: 'Girls PG' },
    { value: 'co_living', label: 'Co-Living' },
    { value: 'shared_apartment', label: 'Shared Apartment' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Filters</h3>
        <button
          onClick={onClearFilters}
          className="text-sm text-primary hover:text-primary/80 transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-6">
        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            City/Location
          </label>
          <input
            type="text"
            placeholder="Enter city name"
            value={filters.city}
            onChange={(e) => handleFilterChange('city', e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-sm"
          />
        </div>

        {/* Property Type */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Property Type
          </label>
          <select
            value={filters.property_type}
            onChange={(e) => handleFilterChange('property_type', e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-sm"
          >
            <option value="">All Types</option>
            {propertyTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Monthly Rent (₹)
          </label>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <input
                type="number"
                placeholder="Min"
                value={filters.min_rent}
                onChange={(e) => handleFilterChange('min_rent', parseInt(e.target.value) || 0)}
                className="flex-1 px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              />
              <span className="text-muted-foreground">to</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.max_rent}
                onChange={(e) => handleFilterChange('max_rent', parseInt(e.target.value) || 50000)}
                className="flex-1 px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              />
            </div>
            <div className="text-xs text-muted-foreground">
              Range: ₹{filters.min_rent?.toLocaleString('en-IN')} - ₹{filters.max_rent?.toLocaleString('en-IN')}
            </div>
          </div>
        </div>

        {/* Nearby University */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Near University
          </label>
          <input
            type="text"
            placeholder="Enter university name"
            value={filters.nearby_university}
            onChange={(e) => handleFilterChange('nearby_university', e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-sm"
          />
        </div>

        {/* Amenities */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Amenities
          </label>
          {isLoadingAmenities ? (
            <div className="text-sm text-muted-foreground">Loading amenities...</div>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {amenities.map(amenity => (
                <label key={amenity.id} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={filters.amenities?.includes(amenity.id)}
                    onChange={() => handleAmenityToggle(amenity.id)}
                    className="rounded border-border text-primary focus:ring-2 focus:ring-primary"
                  />
                  <span className="text-sm text-foreground">{amenity.name}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Active Filters Display */}
        <div className="pt-4 border-t border-border">
          <h4 className="text-sm font-medium text-foreground mb-2">Active Filters</h4>
          <div className="flex flex-wrap gap-2">
            {filters.city && (
              <span className="inline-flex items-center px-2 py-1 rounded-md bg-primary/10 text-primary text-xs">
                City: {filters.city}
                <button
                  onClick={() => handleFilterChange('city', '')}
                  className="ml-1 hover:text-primary/80"
                >
                  ×
                </button>
              </span>
            )}
            {filters.property_type && (
              <span className="inline-flex items-center px-2 py-1 rounded-md bg-primary/10 text-primary text-xs">
                {propertyTypes.find(t => t.value === filters.property_type)?.label}
                <button
                  onClick={() => handleFilterChange('property_type', '')}
                  className="ml-1 hover:text-primary/80"
                >
                  ×
                </button>
              </span>
            )}
            {filters.min_rent > 0 || filters.max_rent < 50000 ? (
              <span className="inline-flex items-center px-2 py-1 rounded-md bg-primary/10 text-primary text-xs">
                ₹{filters.min_rent?.toLocaleString('en-IN')} - ₹{filters.max_rent?.toLocaleString('en-IN')}
                <button
                  onClick={() => onFilterChange({ min_rent: 0, max_rent: 50000 })}
                  className="ml-1 hover:text-primary/80"
                >
                  ×
                </button>
              </span>
            ) : null}
            {filters.amenities?.length > 0 && (
              <span className="inline-flex items-center px-2 py-1 rounded-md bg-primary/10 text-primary text-xs">
                {filters.amenities.length} amenities
                <button
                  onClick={() => handleFilterChange('amenities', [])}
                  className="ml-1 hover:text-primary/80"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;