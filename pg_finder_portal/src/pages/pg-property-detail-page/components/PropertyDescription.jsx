import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PropertyDescription = ({ property = {} }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const defaultProperty = {
    description: `Welcome to Sunrise PG for Girls, a premium accommodation facility designed specifically for working women and female students. Located in the heart of Sector 15, Noida, our PG offers a safe, comfortable, and homely environment that ensures peace of mind for both residents and their families.\n\nOur spacious rooms are fully furnished with modern amenities including air conditioning, high-speed WiFi, and 24/7 water supply. Each room is thoughtfully designed to provide maximum comfort while maintaining privacy and personal space.\n\nWe pride ourselves on maintaining the highest standards of cleanliness and hygiene throughout the facility. Our dedicated housekeeping staff ensures that common areas and individual rooms are kept spotless at all times.\n\nThe property features excellent connectivity to major IT hubs, educational institutions, and commercial centers. Amity University is just 1.2 km away, making it an ideal choice for students. The nearby metro station provides easy access to Delhi and other parts of NCR.`,
    houseRules: [
      "No smoking or alcohol consumption on premises",
      "Visitors allowed only in common areas between 10 AM - 8 PM",
      "Maintain silence after 10 PM for peaceful environment",
      "Keep common areas clean and tidy after use",
      "No pets allowed in the facility",
      "Monthly rent to be paid by 5th of every month",
      "One month notice required before vacating",
      "ID proof mandatory for all visitors"
    ],
    nearbyLandmarks: [
      { name: "Amity University", distance: "1.2 km", type: "education", icon: "GraduationCap" },
      { name: "Sector 15 Metro Station", distance: "800 m", type: "transport", icon: "Train" },
      { name: "DLF Mall of India", distance: "2.5 km", type: "shopping", icon: "ShoppingBag" },
      { name: "Fortis Hospital", distance: "1.8 km", type: "healthcare", icon: "Heart" },
      { name: "Brahmaputra Market", distance: "500 m", type: "market", icon: "Store" },
      { name: "City Park", distance: "600 m", type: "recreation", icon: "Trees" },
      { name: "HDFC Bank ATM", distance: "300 m", type: "banking", icon: "CreditCard" },
      { name: "McDonald\'s", distance: "400 m", type: "food", icon: "Utensils" }
    ],
    highlights: [
      "Prime location in Sector 15, Noida",
      "Walking distance to Amity University",
      "24/7 security with CCTV surveillance",
      "Homely environment with nutritious meals",
      "High-speed internet connectivity",
      "Regular housekeeping services",
      "Power backup facility",
      "Dedicated study areas"
    ]
  };

  const propertyData = { ...defaultProperty, ...property };
  const maxLength = 300;
  const shouldTruncate = propertyData?.description?.length > maxLength;
  const displayDescription = shouldTruncate && !isExpanded 
    ? propertyData?.description?.substring(0, maxLength) + "..."
    : propertyData?.description;

  const landmarkTypes = {
    education: { color: "bg-blue-50 text-blue-700 border-blue-200" },
    transport: { color: "bg-green-50 text-green-700 border-green-200" },
    shopping: { color: "bg-purple-50 text-purple-700 border-purple-200" },
    healthcare: { color: "bg-red-50 text-red-700 border-red-200" },
    market: { color: "bg-orange-50 text-orange-700 border-orange-200" },
    recreation: { color: "bg-teal-50 text-teal-700 border-teal-200" },
    banking: { color: "bg-indigo-50 text-indigo-700 border-indigo-200" },
    food: { color: "bg-pink-50 text-pink-700 border-pink-200" }
  };

  return (
    <div className="space-y-8">
      {/* Property Description */}
      <div className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-foreground mb-4">
          About This Property
        </h2>
        <div className="prose prose-sm max-w-none">
          <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
            {displayDescription}
          </p>
          {shouldTruncate && (
            <Button
              variant="link"
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-2 p-0 h-auto text-primary"
            >
              {isExpanded ? 'Show Less' : 'Read More'}
              <Icon 
                name={isExpanded ? "ChevronUp" : "ChevronDown"} 
                size={16} 
                className="ml-1" 
              />
            </Button>
          )}
        </div>
      </div>
      {/* Property Highlights */}
      <div className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-foreground mb-4">
          Property Highlights
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {propertyData?.highlights?.map((highlight, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
              <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
              <span className="text-sm text-foreground">{highlight}</span>
            </div>
          ))}
        </div>
      </div>
      {/* House Rules */}
      <div className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-sm">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="FileText" size={24} className="text-primary" />
          <h2 className="text-2xl font-bold text-foreground">
            House Rules
          </h2>
        </div>
        <div className="space-y-3">
          {propertyData?.houseRules?.map((rule, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 border border-border rounded-lg">
              <div className="w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-bold">{index + 1}</span>
              </div>
              <span className="text-sm text-foreground leading-relaxed">{rule}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Nearby Landmarks */}
      <div className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-sm">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="MapPin" size={24} className="text-primary" />
          <h2 className="text-2xl font-bold text-foreground">
            Nearby Landmarks
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {propertyData?.nearbyLandmarks?.map((landmark, index) => {
            const typeStyle = landmarkTypes?.[landmark?.type] || landmarkTypes?.market;
            return (
              <div key={index} className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:shadow-sm transition-shadow duration-200">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center border
                  ${typeStyle?.color}
                `}>
                  <Icon name={landmark?.icon} size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-foreground truncate">
                    {landmark?.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {landmark?.distance} away
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PropertyDescription;