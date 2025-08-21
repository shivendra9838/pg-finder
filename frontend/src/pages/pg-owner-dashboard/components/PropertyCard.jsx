import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PropertyCard = ({ property, onStatusToggle, onEdit, onViewDetails }) => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleStatusToggle = async () => {
    setIsLoading(true);
    await onStatusToggle(property?.id);
    setIsLoading(false);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    })?.format(price);
  };

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-success/10 text-success border-success/20',
      inactive: 'bg-error/10 text-error border-error/20',
      pending: 'bg-warning/10 text-warning border-warning/20'
    };
    return colors?.[status] || colors?.pending;
  };

  const getOccupancyColor = (rate) => {
    if (rate >= 80) return 'text-success';
    if (rate >= 50) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-all duration-200">
      {/* Property Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={property?.images?.[0] || "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400"}
          alt={property?.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(property?.status)}`}>
            {property?.status?.charAt(0)?.toUpperCase() + property?.status?.slice(1)}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <div className="bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-xs">
            {property?.enquiries || 0} enquiries
          </div>
        </div>
      </div>
      {/* Property Details */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-foreground text-lg mb-1">{property?.name}</h3>
            <div className="flex items-center text-muted-foreground text-sm mb-2">
              <Icon name="MapPin" size={14} className="mr-1" />
              <span>{property?.location}</span>
            </div>
            <div className="text-lg font-bold text-foreground font-mono">
              {formatPrice(property?.rent)}/month
            </div>
          </div>
        </div>

        {/* Property Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4 p-3 bg-muted/50 rounded-lg">
          <div className="text-center">
            <div className="text-lg font-bold text-foreground font-mono">{property?.totalRooms}</div>
            <div className="text-xs text-muted-foreground">Total Rooms</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-foreground font-mono">{property?.occupiedRooms}</div>
            <div className="text-xs text-muted-foreground">Occupied</div>
          </div>
          <div className="text-center">
            <div className={`text-lg font-bold font-mono ${getOccupancyColor(property?.occupancyRate)}`}>
              {property?.occupancyRate}%
            </div>
            <div className="text-xs text-muted-foreground">Occupancy</div>
          </div>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-4">
          {property?.amenities?.slice(0, 4)?.map((amenity, index) => (
            <span key={index} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
              {amenity}
            </span>
          ))}
          {property?.amenities?.length > 4 && (
            <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">
              +{property?.amenities?.length - 4} more
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Edit"
            iconPosition="left"
            onClick={() => onEdit(property)}
            className="flex-1"
          >
            Edit
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Eye"
            iconPosition="left"
            onClick={() => navigate(`/pg-property-detail-page?id=${property?.id}`)}
            className="flex-1"
          >
            View
          </Button>
          <Button
            variant={property?.status === 'active' ? 'warning' : 'success'}
            size="sm"
            iconName={property?.status === 'active' ? 'PauseCircle' : 'PlayCircle'}
            loading={isLoading}
            onClick={handleStatusToggle}
            className="flex-1"
          >
            {property?.status === 'active' ? 'Pause' : 'Activate'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;