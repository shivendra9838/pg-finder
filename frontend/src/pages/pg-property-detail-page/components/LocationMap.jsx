import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LocationMap = ({ 
  property = {},
  nearbyPlaces = []
}) => {
  const [activeTab, setActiveTab] = useState('map');

  const defaultProperty = {
    name: "Sunrise PG for Girls",
    address: "Sector 15, Noida, Uttar Pradesh 201301",
    coordinates: { lat: 28.5355, lng: 77.3910 },
    university: "Amity University",
    universityDistance: "1.2 km"
  };

  const defaultNearbyPlaces = [
    { name: "Amity University", distance: "1.2 km", type: "education", walkTime: "15 min" },
    { name: "Sector 15 Metro", distance: "800 m", type: "transport", walkTime: "10 min" },
    { name: "DLF Mall of India", distance: "2.5 km", type: "shopping", walkTime: "30 min" },
    { name: "Fortis Hospital", distance: "1.8 km", type: "healthcare", walkTime: "22 min" },
    { name: "Brahmaputra Market", distance: "500 m", type: "market", walkTime: "6 min" },
    { name: "City Park", distance: "600 m", type: "recreation", walkTime: "8 min" }
  ];

  const propertyData = { ...defaultProperty, ...property };
  const nearbyData = nearbyPlaces?.length > 0 ? nearbyPlaces : defaultNearbyPlaces;

  const placeTypes = {
    education: { icon: "GraduationCap", color: "text-blue-600", bg: "bg-blue-50" },
    transport: { icon: "Train", color: "text-green-600", bg: "bg-green-50" },
    shopping: { icon: "ShoppingBag", color: "text-purple-600", bg: "bg-purple-50" },
    healthcare: { icon: "Heart", color: "text-red-600", bg: "bg-red-50" },
    market: { icon: "Store", color: "text-orange-600", bg: "bg-orange-50" },
    recreation: { icon: "Trees", color: "text-teal-600", bg: "bg-teal-50" }
  };

  const tabs = [
    { id: 'map', label: 'Map View', icon: 'Map' },
    { id: 'nearby', label: 'Nearby Places', icon: 'MapPin' },
    { id: 'transport', label: 'Transport', icon: 'Car' }
  ];

  const transportOptions = [
    { type: "Metro", name: "Sector 15 Metro Station", distance: "800 m", time: "10 min walk" },
    { type: "Bus", name: "Sector 15 Bus Stop", distance: "300 m", time: "4 min walk" },
    { type: "Auto/Taxi", name: "Available 24/7", distance: "On-demand", time: "Immediate" },
    { type: "University Bus", name: "Amity Shuttle", distance: "200 m pickup", time: "15 min to campus" }
  ];

  const MapView = () => (
    <div className="space-y-4">
      {/* Address Info */}
      <div className="bg-muted/30 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="MapPin" size={20} className="text-primary mt-1" />
          <div>
            <h3 className="font-semibold text-foreground mb-1">
              {propertyData?.name}
            </h3>
            <p className="text-sm text-muted-foreground">
              {propertyData?.address}
            </p>
            <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
              <span>📍 {propertyData?.universityDistance} from {propertyData?.university}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Google Maps Embed */}
      <div className="relative bg-muted rounded-lg overflow-hidden" style={{ height: '400px' }}>
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title={propertyData?.name}
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${propertyData?.coordinates?.lat},${propertyData?.coordinates?.lng}&z=14&output=embed`}
          className="border-0"
        />
        
        {/* Map Controls Overlay */}
        <div className="absolute top-4 right-4 space-y-2">
          <Button
            variant="secondary"
            size="icon"
            className="bg-white/90 backdrop-blur-sm"
            onClick={() => window.open(`https://www.google.com/maps?q=${propertyData?.coordinates?.lat},${propertyData?.coordinates?.lng}`, '_blank')}
          >
            <Icon name="ExternalLink" size={16} />
          </Button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="outline"
          iconName="Navigation"
          iconPosition="left"
          onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${propertyData?.coordinates?.lat},${propertyData?.coordinates?.lng}`, '_blank')}
        >
          Get Directions
        </Button>
        <Button
          variant="outline"
          iconName="Share2"
          iconPosition="left"
          onClick={() => {
            if (navigator.share) {
              navigator.share({
                title: propertyData?.name,
                text: `Check out this PG location: ${propertyData?.address}`,
                url: window.location?.href
              });
            }
          }}
        >
          Share Location
        </Button>
      </div>
    </div>
  );

  const NearbyPlacesView = () => (
    <div className="space-y-4">
      {nearbyData?.map((place, index) => {
        const placeType = placeTypes?.[place?.type] || placeTypes?.market;
        return (
          <div key={index} className="flex items-center space-x-4 p-4 border border-border rounded-lg hover:shadow-sm transition-shadow duration-200">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${placeType?.bg}`}>
              <Icon name={placeType?.icon} size={20} className={placeType?.color} />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-foreground">{place?.name}</h4>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <span className="flex items-center space-x-1">
                  <Icon name="MapPin" size={14} />
                  <span>{place?.distance}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Icon name="Clock" size={14} />
                  <span>{place?.walkTime} walk</span>
                </span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => window.open(`https://www.google.com/maps/search/${encodeURIComponent(place?.name + ' near ' + propertyData?.address)}`, '_blank')}
            >
              <Icon name="ExternalLink" size={16} />
            </Button>
          </div>
        );
      })}
    </div>
  );

  const TransportView = () => (
    <div className="space-y-4">
      {transportOptions?.map((transport, index) => (
        <div key={index} className="flex items-center space-x-4 p-4 border border-border rounded-lg">
          <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center">
            <Icon name="Car" size={20} />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-foreground">{transport?.type}</h4>
            <p className="text-sm text-muted-foreground">{transport?.name}</p>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
              <span>{transport?.distance}</span>
              <span>• {transport?.time}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'map':
        return <MapView />;
      case 'nearby':
        return <NearbyPlacesView />;
      case 'transport':
        return <TransportView />;
      default:
        return <MapView />;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-sm">
      {/* Section Header */}
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="MapPin" size={24} className="text-primary" />
        <h2 className="text-2xl font-bold text-foreground">
          Location & Nearby
        </h2>
      </div>
      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-6 bg-muted/30 rounded-lg p-1">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`
              flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 flex-1 justify-center
              ${activeTab === tab?.id
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }
            `}
          >
            <Icon name={tab?.icon} size={16} />
            <span className="hidden sm:inline">{tab?.label}</span>
          </button>
        ))}
      </div>
      {/* Tab Content */}
      {renderTabContent()}
    </div>
  );
};

export default LocationMap;