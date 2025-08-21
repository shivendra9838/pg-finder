import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const PropertyActionPanel = ({ 
  property = {}, 
  user = null, 
  onEnquiry = () => {}, 
  onBooking = () => {}, 
  onContact = () => {},
  onEdit = () => {},
  onToggleStatus = () => {},
  className = ""
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();

  const handleAuthRequired = (action) => {
    if (!user) {
      navigate('/user-authentication-login-register');
      return;
    }
    action();
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    })?.format(price);
  };

  const StudentActions = () => (
    <div className="space-y-3">
      <div className="text-center border-b border-border pb-3">
        <div className="text-2xl font-bold text-foreground font-mono">
          {formatPrice(property?.rent || 8500)}/month
        </div>
        <div className="text-sm text-muted-foreground">
          + ₹{property?.deposit || 5000} deposit
        </div>
      </div>

      <div className="space-y-2">
        <Button
          variant="default"
          fullWidth
          iconName="Calendar"
          iconPosition="left"
          onClick={() => handleAuthRequired(onBooking)}
        >
          Book Now
        </Button>
        
        <Button
          variant="outline"
          fullWidth
          iconName="MessageSquare"
          iconPosition="left"
          onClick={() => handleAuthRequired(onEnquiry)}
        >
          Send Enquiry
        </Button>
        
        <Button
          variant="ghost"
          fullWidth
          iconName="Phone"
          iconPosition="left"
          onClick={() => handleAuthRequired(onContact)}
        >
          Contact Owner
        </Button>
      </div>

      <div className="flex space-x-2 pt-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handleAuthRequired(() => {})}
          className="flex-1"
        >
          <Icon name="Heart" size={18} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handleAuthRequired(() => {})}
          className="flex-1"
        >
          <Icon name="Share2" size={18} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handleAuthRequired(() => {})}
          className="flex-1"
        >
          <Icon name="Flag" size={18} />
        </Button>
      </div>
    </div>
  );

  const OwnerActions = () => (
    <div className="space-y-3">
      <div className="text-center border-b border-border pb-3">
        <div className="text-lg font-semibold text-foreground">
          Property Management
        </div>
        <div className="text-sm text-muted-foreground">
          {property?.status || 'Active'}
        </div>
      </div>

      <div className="space-y-2">
        <Button
          variant="default"
          fullWidth
          iconName="Edit"
          iconPosition="left"
          onClick={onEdit}
        >
          Edit Property
        </Button>
        
        <Button
          variant="outline"
          fullWidth
          iconName="BarChart3"
          iconPosition="left"
          onClick={() => {}}
        >
          View Analytics
        </Button>
        
        <Button
          variant={property?.status === 'active' ? 'warning' : 'success'}
          fullWidth
          iconName={property?.status === 'active' ? 'PauseCircle' : 'PlayCircle'}
          iconPosition="left"
          onClick={onToggleStatus}
        >
          {property?.status === 'active' ? 'Pause Listing' : 'Activate Listing'}
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-2 pt-2">
        <div className="text-center p-2 bg-muted rounded-lg">
          <div className="text-lg font-bold text-foreground font-mono">
            {property?.enquiries || 12}
          </div>
          <div className="text-xs text-muted-foreground">Enquiries</div>
        </div>
        <div className="text-center p-2 bg-muted rounded-lg">
          <div className="text-lg font-bold text-foreground font-mono">
            {property?.views || 156}
          </div>
          <div className="text-xs text-muted-foreground">Views</div>
        </div>
      </div>
    </div>
  );

  const GuestActions = () => (
    <div className="space-y-3">
      <div className="text-center border-b border-border pb-3">
        <div className="text-2xl font-bold text-foreground font-mono">
          {formatPrice(property?.rent || 8500)}/month
        </div>
        <div className="text-sm text-muted-foreground">
          Sign in to book or enquire
        </div>
      </div>

      <div className="space-y-2">
        <Button
          variant="default"
          fullWidth
          iconName="LogIn"
          iconPosition="left"
          onClick={() => navigate('/user-authentication-login-register')}
        >
          Sign In to Book
        </Button>
        
        <Button
          variant="outline"
          fullWidth
          iconName="UserPlus"
          iconPosition="left"
          onClick={() => navigate('/user-authentication-login-register')}
        >
          Create Account
        </Button>
      </div>

      <div className="text-center pt-2">
        <p className="text-xs text-muted-foreground">
          Join thousands of students finding their perfect PG
        </p>
      </div>
    </div>
  );

  const renderActions = () => {
    if (!user) return <GuestActions />;
    if (user?.role === 'owner') return <OwnerActions />;
    return <StudentActions />;
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className={`hidden lg:block sticky top-24 ${className}`}>
        <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
          {renderActions()}
        </div>
      </div>
      {/* Mobile Sticky Panel */}
      <div className="lg:hidden fixed bottom-16 left-0 right-0 z-30 bg-background/95 backdrop-blur-sm border-t border-border">
        <div className="px-4 py-3">
          {!isExpanded ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="text-lg font-bold text-foreground font-mono">
                  {formatPrice(property?.rent || 8500)}/month
                </div>
                {user?.role === 'owner' && (
                  <div className="text-sm text-muted-foreground">
                    {property?.enquiries || 12} enquiries
                  </div>
                )}
              </div>
              <div className="flex items-center space-x-2">
                {!user ? (
                  <Button
                    variant="default"
                    onClick={() => navigate('/user-authentication-login-register')}
                  >
                    Sign In
                  </Button>
                ) : user?.role === 'owner' ? (
                  <Button
                    variant="default"
                    iconName="Edit"
                    onClick={onEdit}
                  >
                    Edit
                  </Button>
                ) : (
                  <Button
                    variant="default"
                    iconName="Calendar"
                    onClick={() => handleAuthRequired(onBooking)}
                  >
                    Book
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsExpanded(!isExpanded)}
                >
                  <Icon name={isExpanded ? "ChevronDown" : "ChevronUp"} size={20} />
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-lg font-semibold text-foreground">
                  Quick Actions
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsExpanded(false)}
                >
                  <Icon name="X" size={20} />
                </Button>
              </div>
              {renderActions()}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default PropertyActionPanel;