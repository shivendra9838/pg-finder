import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PropertyHeader = ({ 
  property = {},
  onShare = () => {},
  onFavorite = () => {},
  isFavorited = false 
}) => {
  const defaultProperty = {
    name: "Sunrise PG for Girls",
    location: "Sector 15, Noida",
    university: "Amity University",
    distance: "1.2 km",
    rating: 4.3,
    reviewCount: 127,
    rent: 8500,
    deposit: 5000,
    verified: true,
    lastUpdated: "2 days ago"
  };

  const propertyData = { ...defaultProperty, ...property };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    })?.format(price);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars?.push(
        <Icon key={i} name="Star" size={16} className="text-amber-400 fill-current" />
      );
    }

    if (hasHalfStar) {
      stars?.push(
        <Icon key="half" name="Star" size={16} className="text-amber-400 fill-current opacity-50" />
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars?.push(
        <Icon key={`empty-${i}`} name="Star" size={16} className="text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-sm">
      {/* Property Name and Actions */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              {propertyData?.name}
            </h1>
            {propertyData?.verified && (
              <div className="flex items-center space-x-1 bg-success/10 text-success px-2 py-1 rounded-full">
                <Icon name="CheckCircle" size={16} />
                <span className="text-xs font-medium">Verified</span>
              </div>
            )}
          </div>
          
          {/* Location and University */}
          <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Icon name="MapPin" size={16} />
              <span className="text-sm">{propertyData?.location}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="GraduationCap" size={16} />
              <span className="text-sm">
                {propertyData?.distance} from {propertyData?.university}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 ml-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onFavorite}
            className={isFavorited ? 'text-red-500' : ''}
          >
            <Icon name={isFavorited ? "Heart" : "Heart"} size={20} className={isFavorited ? 'fill-current' : ''} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onShare}
          >
            <Icon name="Share2" size={20} />
          </Button>
        </div>
      </div>
      {/* Rating and Reviews */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0 mb-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1">
            {renderStars(propertyData?.rating)}
          </div>
          <span className="text-lg font-semibold text-foreground">
            {propertyData?.rating}
          </span>
          <span className="text-muted-foreground">
            ({propertyData?.reviewCount} reviews)
          </span>
        </div>

        <div className="text-sm text-muted-foreground">
          Updated {propertyData?.lastUpdated}
        </div>
      </div>
      {/* Pricing */}
      <div className="bg-muted/30 rounded-lg p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold text-foreground font-mono">
              {formatPrice(propertyData?.rent)}
            </span>
            <span className="text-muted-foreground">/month</span>
          </div>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Icon name="Shield" size={16} />
              <span>Security: {formatPrice(propertyData?.deposit)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Calendar" size={16} />
              <span>Available Now</span>
            </div>
          </div>
        </div>
      </div>
      {/* Quick Info Tags */}
      <div className="flex flex-wrap gap-2 mt-4">
        <div className="flex items-center space-x-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
          <Icon name="Users" size={14} />
          <span>Girls Only</span>
        </div>
        <div className="flex items-center space-x-1 bg-success/10 text-success px-3 py-1 rounded-full text-sm">
          <Icon name="Wifi" size={14} />
          <span>Free WiFi</span>
        </div>
        <div className="flex items-center space-x-1 bg-accent/10 text-accent px-3 py-1 rounded-full text-sm">
          <Icon name="Car" size={14} />
          <span>Parking Available</span>
        </div>
        <div className="flex items-center space-x-1 bg-secondary/10 text-secondary px-3 py-1 rounded-full text-sm">
          <Icon name="Utensils" size={14} />
          <span>Meals Included</span>
        </div>
      </div>
    </div>
  );
};

export default PropertyHeader;