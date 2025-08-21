import React, { useState, useEffect } from 'react';
import PGService from '../../../services/pgService';

const AmenitiesForm = ({ formData, onChange }) => {
  const [availableAmenities, setAvailableAmenities] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [customAmenity, setCustomAmenity] = useState('');

  useEffect(() => {
    loadAmenities();
  }, []);

  const loadAmenities = async () => {
    setIsLoading(true);
    try {
      const amenities = await PGService.getAmenities();
      setAvailableAmenities(amenities);
    } catch (error) {
      console.error('Failed to load amenities:', error);
      // Fallback to default amenities
      setAvailableAmenities(getDefaultAmenities());
    } finally {
      setIsLoading(false);
    }
  };

  const getDefaultAmenities = () => [
    { id: 1, name: 'WiFi', icon_name: 'wifi', category: 'connectivity' },
    { id: 2, name: 'Air Conditioning', icon_name: 'snowflake', category: 'comfort' },
    { id: 3, name: 'Laundry', icon_name: 'shirt', category: 'facilities' },
    { id: 4, name: 'Kitchen', icon_name: 'chef-hat', category: 'facilities' },
    { id: 5, name: 'Parking', icon_name: 'car', category: 'convenience' },
    { id: 6, name: 'Security', icon_name: 'shield', category: 'safety' },
    { id: 7, name: 'CCTV', icon_name: 'camera', category: 'safety' },
    { id: 8, name: 'Power Backup', icon_name: 'zap', category: 'utilities' },
    { id: 9, name: 'Water Purifier', icon_name: 'droplets', category: 'utilities' },
    { id: 10, name: 'Refrigerator', icon_name: 'refrigerator', category: 'appliances' },
    { id: 11, name: 'Geyser', icon_name: 'thermometer', category: 'utilities' },
    { id: 12, name: 'Balcony', icon_name: 'home', category: 'space' },
    { id: 13, name: 'Study Table', icon_name: 'book-open', category: 'furniture' },
    { id: 14, name: 'Wardrobe', icon_name: 'archive', category: 'furniture' },
    { id: 15, name: 'Meals Included', icon_name: 'utensils', category: 'food' },
    { id: 16, name: 'Housekeeping', icon_name: 'broom', category: 'services' },
    { id: 17, name: 'Gym', icon_name: 'dumbbell', category: 'fitness' },
    { id: 18, name: 'TV/Entertainment', icon_name: 'tv', category: 'entertainment' },
    { id: 19, name: 'Near Metro', icon_name: 'train', category: 'location' },
    { id: 20, name: 'Near Hospital', icon_name: 'heart-pulse', category: 'location' }
  ];

  const handleAmenityToggle = (amenityId) => {
    const currentAmenities = formData.amenities || [];
    let updatedAmenities;
    
    if (currentAmenities.includes(amenityId)) {
      updatedAmenities = currentAmenities.filter(id => id !== amenityId);
    } else {
      updatedAmenities = [...currentAmenities, amenityId];
    }
    
    onChange({ amenities: updatedAmenities });
  };

  const handleAddCustomAmenity = () => {
    if (!customAmenity.trim()) return;
    
    // In a real app, you might want to save this to the database
    // For now, we'll just add it to the local state with a temporary ID
    const newAmenity = {
      id: `custom_${Date.now()}`,
      name: customAmenity.trim(),
      icon_name: 'plus',
      category: 'custom'
    };
    
    setAvailableAmenities(prev => [...prev, newAmenity]);
    handleAmenityToggle(newAmenity.id);
    setCustomAmenity('');
  };

  const groupedAmenities = availableAmenities.reduce((groups, amenity) => {
    const category = amenity.category || 'other';
    if (!groups[category]) groups[category] = [];
    groups[category].push(amenity);
    return groups;
  }, {});

  const categoryLabels = {
    connectivity: 'Internet & Connectivity',
    comfort: 'Comfort & Climate',
    facilities: 'Facilities',
    convenience: 'Convenience',
    safety: 'Safety & Security',
    utilities: 'Utilities',
    appliances: 'Appliances',
    space: 'Space & Area',
    furniture: 'Furniture',
    food: 'Food & Dining',
    services: 'Services',
    fitness: 'Fitness & Recreation',
    entertainment: 'Entertainment',
    location: 'Location Benefits',
    custom: 'Custom Amenities',
    other: 'Other'
  };

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto"></div>
        <p className="mt-2 text-muted-foreground">Loading amenities...</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-foreground mb-6">Property Amenities</h2>
      
      <div className="space-y-8">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h4 className="text-sm font-medium text-yellow-900">Amenities Help</h4>
              <p className="text-sm text-yellow-800 mt-1">
                Select all amenities available at your property. More amenities can attract more students and justify higher rent.
              </p>
            </div>
          </div>
        </div>

        {/* Selected Amenities Count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {formData.amenities?.length || 0} amenities selected
          </p>
          <button
            type="button"
            onClick={() => onChange({ amenities: [] })}
            className="text-sm text-primary hover:text-primary/80 transition-colors"
            disabled={!formData.amenities?.length}
          >
            Clear All
          </button>
        </div>

        {/* Amenities by Category */}
        {Object.entries(groupedAmenities).map(([category, amenities]) => (
          <div key={category}>
            <h3 className="text-lg font-medium text-foreground mb-4">
              {categoryLabels[category] || category}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {amenities.map(amenity => (
                <label
                  key={amenity.id}
                  className={`flex items-center p-3 border rounded-lg cursor-pointer transition-all ${
                    formData.amenities?.includes(amenity.id)
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-border bg-background hover:border-primary/30'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={formData.amenities?.includes(amenity.id) || false}
                    onChange={() => handleAmenityToggle(amenity.id)}
                    className="sr-only"
                  />
                  <div className="flex items-center space-x-2 w-full">
                    <div className={`w-5 h-5 border rounded flex items-center justify-center ${
                      formData.amenities?.includes(amenity.id)
                        ? 'border-primary bg-primary'
                        : 'border-border'
                    }`}>
                      {formData.amenities?.includes(amenity.id) && (
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <span className="text-sm font-medium truncate">{amenity.name}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        ))}

        {/* Add Custom Amenity */}
        <div className="bg-card border border-border rounded-lg p-4">
          <h4 className="text-sm font-medium text-foreground mb-3">Add Custom Amenity</h4>
          <div className="flex space-x-2">
            <input
              type="text"
              value={customAmenity}
              onChange={(e) => setCustomAmenity(e.target.value)}
              placeholder="Enter custom amenity (e.g., Rooftop Access)"
              className="flex-1 px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              onKeyPress={(e) => e.key === 'Enter' && handleAddCustomAmenity()}
            />
            <button
              type="button"
              onClick={handleAddCustomAmenity}
              disabled={!customAmenity.trim()}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              Add
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Can't find an amenity? Add your own custom amenity here.
          </p>
        </div>

        {/* Selected Amenities Preview */}
        {formData.amenities?.length > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="text-sm font-medium text-green-900 mb-3">Selected Amenities Preview</h4>
            <div className="flex flex-wrap gap-2">
              {formData.amenities.map(amenityId => {
                const amenity = availableAmenities.find(a => a.id === amenityId);
                return amenity ? (
                  <span
                    key={amenityId}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800"
                  >
                    {amenity.name}
                    <button
                      type="button"
                      onClick={() => handleAmenityToggle(amenityId)}
                      className="ml-2 text-green-600 hover:text-green-800"
                    >
                      ×
                    </button>
                  </span>
                ) : null;
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AmenitiesForm;