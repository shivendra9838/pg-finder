import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BookingStatusPanel = ({ bookings, user }) => {
  const navigate = useNavigate();

  if (!user || !bookings || bookings?.length === 0) {
    return null;
  }

  const getStatusColor = (status) => {
    const colors = {
      'pending': 'text-warning',
      'confirmed': 'text-success',
      'rejected': 'text-error',
      'visited': 'text-primary'
    };
    return colors?.[status] || 'text-muted-foreground';
  };

  const getStatusIcon = (status) => {
    const icons = {
      'pending': 'Clock',
      'confirmed': 'CheckCircle',
      'rejected': 'XCircle',
      'visited': 'MapPin'
    };
    return icons?.[status] || 'Circle';
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Your Bookings</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/student-dashboard')}
          iconName="ExternalLink"
          iconPosition="right"
        >
          View All
        </Button>
      </div>
      <div className="space-y-3">
        {bookings?.slice(0, 3)?.map((booking) => (
          <div
            key={booking?.id}
            className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors duration-200"
          >
            <div className="flex items-center space-x-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getStatusColor(booking?.status)} bg-current/10`}>
                <Icon name={getStatusIcon(booking?.status)} size={16} className={getStatusColor(booking?.status)} />
              </div>
              <div>
                <p className="font-medium text-foreground text-sm">{booking?.pgName}</p>
                <p className="text-xs text-muted-foreground">{booking?.location}</p>
              </div>
            </div>

            <div className="text-right">
              <p className={`text-sm font-medium capitalize ${getStatusColor(booking?.status)}`}>
                {booking?.status}
              </p>
              <p className="text-xs text-muted-foreground">
                {booking?.visitDate ? formatDate(booking?.visitDate) : formatDate(booking?.enquiryDate)}
              </p>
            </div>
          </div>
        ))}
      </div>
      {bookings?.length === 0 && (
        <div className="text-center py-6">
          <Icon name="Calendar" size={32} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-muted-foreground text-sm">No bookings yet</p>
          <p className="text-xs text-muted-foreground">Start exploring PGs to make your first booking</p>
        </div>
      )}
    </div>
  );
};

export default BookingStatusPanel;