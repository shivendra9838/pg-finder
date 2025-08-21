import React from 'react';
import Icon from '../../../components/AppIcon';

const AmenitiesSection = ({ amenities = [] }) => {
  const defaultAmenities = [
    { name: "Air Conditioning", icon: "Wind", available: true, category: "comfort" },
    { name: "Free WiFi", icon: "Wifi", available: true, category: "connectivity" },
    { name: "24/7 Water Supply", icon: "Droplets", available: true, category: "utilities" },
    { name: "Fully Furnished", icon: "Sofa", available: true, category: "furnishing" },
    { name: "Laundry Service", icon: "Shirt", available: true, category: "services" },
    { name: "Security Guard", icon: "Shield", available: true, category: "security" },
    { name: "CCTV Surveillance", icon: "Camera", available: true, category: "security" },
    { name: "Power Backup", icon: "Zap", available: true, category: "utilities" },
    { name: "Parking Space", icon: "Car", available: true, category: "facilities" },
    { name: "Common Kitchen", icon: "ChefHat", available: true, category: "facilities" },
    { name: "Study Room", icon: "BookOpen", available: true, category: "facilities" },
    { name: "Gym Access", icon: "Dumbbell", available: false, category: "facilities" },
    { name: "Swimming Pool", icon: "Waves", available: false, category: "facilities" },
    { name: "Housekeeping", icon: "Sparkles", available: true, category: "services" },
    { name: "Meal Service", icon: "Utensils", available: true, category: "services" },
    { name: "Recreation Room", icon: "Gamepad2", available: true, category: "facilities" }
  ];

  const amenityData = amenities?.length > 0 ? amenities : defaultAmenities;

  const categories = {
    comfort: { name: "Comfort", color: "bg-blue-50 text-blue-700 border-blue-200" },
    connectivity: { name: "Connectivity", color: "bg-green-50 text-green-700 border-green-200" },
    utilities: { name: "Utilities", color: "bg-purple-50 text-purple-700 border-purple-200" },
    furnishing: { name: "Furnishing", color: "bg-orange-50 text-orange-700 border-orange-200" },
    services: { name: "Services", color: "bg-pink-50 text-pink-700 border-pink-200" },
    security: { name: "Security", color: "bg-red-50 text-red-700 border-red-200" },
    facilities: { name: "Facilities", color: "bg-indigo-50 text-indigo-700 border-indigo-200" }
  };

  const groupedAmenities = amenityData?.reduce((acc, amenity) => {
    const category = amenity?.category || 'facilities';
    if (!acc?.[category]) {
      acc[category] = [];
    }
    acc?.[category]?.push(amenity);
    return acc;
  }, {});

  const AmenityItem = ({ amenity }) => (
    <div className={`
      flex items-center space-x-3 p-3 rounded-lg border transition-all duration-200
      ${amenity?.available 
        ? 'bg-card border-border hover:shadow-sm' 
        : 'bg-muted/30 border-muted opacity-60'
      }
    `}>
      <div className={`
        w-10 h-10 rounded-full flex items-center justify-center
        ${amenity?.available 
          ? 'bg-primary/10 text-primary' :'bg-muted text-muted-foreground'
        }
      `}>
        <Icon name={amenity?.icon} size={20} />
      </div>
      <div className="flex-1">
        <span className={`
          text-sm font-medium
          ${amenity?.available ? 'text-foreground' : 'text-muted-foreground'}
        `}>
          {amenity?.name}
        </span>
      </div>
      <div className="flex items-center">
        {amenity?.available ? (
          <Icon name="Check" size={16} className="text-success" />
        ) : (
          <Icon name="X" size={16} className="text-error" />
        )}
      </div>
    </div>
  );

  const CategorySection = ({ categoryKey, amenities }) => {
    const category = categories?.[categoryKey];
    const availableCount = amenities?.filter(a => a?.available)?.length;
    
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-semibold text-foreground">
              {category?.name}
            </h3>
            <span className={`
              px-2 py-1 rounded-full text-xs font-medium border
              ${category?.color}
            `}>
              {availableCount}/{amenities?.length} available
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {amenities?.map((amenity, index) => (
            <AmenityItem key={index} amenity={amenity} />
          ))}
        </div>
      </div>
    );
  };

  const totalAmenities = amenityData?.length;
  const availableAmenities = amenityData?.filter(a => a?.available)?.length;

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-sm">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Amenities & Facilities
          </h2>
          <p className="text-muted-foreground">
            {availableAmenities} of {totalAmenities} amenities available
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary font-mono">
            {Math.round((availableAmenities / totalAmenities) * 100)}%
          </div>
          <div className="text-xs text-muted-foreground">Coverage</div>
        </div>
      </div>
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-500"
            style={{ width: `${(availableAmenities / totalAmenities) * 100}%` }}
          />
        </div>
      </div>
      {/* Amenities by Category */}
      <div className="space-y-8">
        {Object.entries(groupedAmenities)?.map(([categoryKey, amenities]) => (
          <CategorySection 
            key={categoryKey} 
            categoryKey={categoryKey} 
            amenities={amenities} 
          />
        ))}
      </div>
      {/* Summary Stats */}
      <div className="mt-8 pt-6 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <div className="text-lg font-bold text-success font-mono">
              {availableAmenities}
            </div>
            <div className="text-xs text-muted-foreground">Available</div>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <div className="text-lg font-bold text-error font-mono">
              {totalAmenities - availableAmenities}
            </div>
            <div className="text-xs text-muted-foreground">Not Available</div>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <div className="text-lg font-bold text-primary font-mono">
              {Object.keys(groupedAmenities)?.length}
            </div>
            <div className="text-xs text-muted-foreground">Categories</div>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <div className="text-lg font-bold text-accent font-mono">
              {Math.round((availableAmenities / totalAmenities) * 100)}%
            </div>
            <div className="text-xs text-muted-foreground">Score</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AmenitiesSection;