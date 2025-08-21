import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PGCard = ({ pg, user, onFavorite, onEnquiry, className = "" }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate('/pg-property-detail-page', { state: { pgId: pg?.id } });
  };

  const handleFavoriteClick = (e) => {
    e?.stopPropagation();
    if (!user) {
      navigate('/user-authentication-login-register');
      return;
    }
    onFavorite(pg?.id);
  };

  const handleEnquiryClick = (e) => {
    e?.stopPropagation();
    if (!user) {
      navigate('/user-authentication-login-register');
      return;
    }
    onEnquiry(pg?.id);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    })?.format(price);
  };

  const getAmenityIcon = (amenity) => {
    const iconMap = {
      'AC': 'Snowflake',
      'WiFi': 'Wifi',
      'Furnished': 'Sofa',
      'Food': 'UtensilsCrossed',
      'Parking': 'Car',
      'Laundry': 'Shirt',
      'Security': 'Shield',
      'Power Backup': 'Zap'
    };
    return iconMap?.[amenity] || 'Check';
  };

  return (
    <div 
      className={`bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-all duration-200 cursor-pointer group ${className}`}
      onClick={handleCardClick}
    >
      <div className="relative">
        <div className="aspect-video overflow-hidden">
          <Image
            src={pg?.images?.[0] || "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400"}
            alt={pg?.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        <button
          onClick={handleFavoriteClick}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
            pg?.isFavorited 
              ? 'bg-error text-error-foreground' 
              : 'bg-background/80 text-muted-foreground hover:bg-background hover:text-foreground'
          }`}
        >
          <Icon name="Heart" size={16} className={pg?.isFavorited ? 'fill-current' : ''} />
        </button>

        {pg?.isNew && (
          <div className="absolute top-3 left-3 bg-success text-success-foreground px-2 py-1 rounded-full text-xs font-medium">
            New
          </div>
        )}

        <div className="absolute bottom-3 left-3 bg-background/90 text-foreground px-2 py-1 rounded text-sm font-medium">
          {pg?.images?.length || 1} Photos
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-200">
              {pg?.name}
            </h3>
            <div className="flex items-center text-sm text-muted-foreground mt-1">
              <Icon name="MapPin" size={14} className="mr-1" />
              <span>{pg?.location}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-foreground font-mono">
              {formatPrice(pg?.rent)}
            </div>
            <div className="text-xs text-muted-foreground">per month</div>
          </div>
        </div>

        <div className="flex items-center text-sm text-muted-foreground mb-3">
          <Icon name="GraduationCap" size={14} className="mr-1" />
          <span>{pg?.nearbyUniversity}</span>
          <span className="mx-2">•</span>
          <span>{pg?.distance} away</span>
        </div>

        <div className="flex flex-wrap gap-1 mb-3">
          {pg?.amenities?.slice(0, 4)?.map((amenity, index) => (
            <div
              key={index}
              className="flex items-center space-x-1 bg-muted px-2 py-1 rounded text-xs text-muted-foreground"
            >
              <Icon name={getAmenityIcon(amenity)} size={12} />
              <span>{amenity}</span>
            </div>
          ))}
          {pg?.amenities?.length > 4 && (
            <div className="bg-muted px-2 py-1 rounded text-xs text-muted-foreground">
              +{pg?.amenities?.length - 4} more
            </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center text-sm">
              <Icon name="Star" size={14} className="text-warning fill-current mr-1" />
              <span className="font-medium text-foreground">{pg?.rating}</span>
              <span className="text-muted-foreground ml-1">({pg?.reviews})</span>
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <Icon name="Users" size={14} className="mr-1" />
              <span>{pg?.occupancy}</span>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleEnquiryClick}
            iconName="MessageSquare"
            iconPosition="left"
          >
            Enquire
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PGCard;