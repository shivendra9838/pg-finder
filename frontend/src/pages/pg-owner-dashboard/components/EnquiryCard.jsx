import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const EnquiryCard = ({ enquiry, onRespond, onContact, onMarkRead }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isResponding, setIsResponding] = useState(false);

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diff = now - new Date(date);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'text-error',
      medium: 'text-warning',
      low: 'text-success'
    };
    return colors?.[priority] || colors?.medium;
  };

  const getStatusColor = (status) => {
    const colors = {
      new: 'bg-primary/10 text-primary border-primary/20',
      responded: 'bg-success/10 text-success border-success/20',
      pending: 'bg-warning/10 text-warning border-warning/20',
      closed: 'bg-muted text-muted-foreground border-border'
    };
    return colors?.[status] || colors?.new;
  };

  const handleRespond = async () => {
    setIsResponding(true);
    await onRespond(enquiry?.id);
    setIsResponding(false);
  };

  return (
    <div className={`bg-card border rounded-lg p-4 transition-all duration-200 ${
      enquiry?.status === 'new' ? 'border-primary/30 shadow-sm' : 'border-border'
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-muted flex-shrink-0">
            <Image
              src={enquiry?.student?.avatar || "https://randomuser.me/api/portraits/men/32.jpg"}
              alt={enquiry?.student?.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2">
              <h4 className="font-medium text-foreground truncate">{enquiry?.student?.name}</h4>
              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(enquiry?.status)}`}>
                {enquiry?.status}
              </span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-muted-foreground mt-1">
              <span>{formatTimeAgo(enquiry?.createdAt)}</span>
              <div className="flex items-center space-x-1">
                <Icon name="Clock" size={12} />
                <span className={getPriorityColor(enquiry?.priority)}>
                  {enquiry?.priority} priority
                </span>
              </div>
            </div>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
        </Button>
      </div>
      {/* Property Info */}
      <div className="flex items-center space-x-2 mb-3 p-2 bg-muted/50 rounded-lg">
        <Icon name="Building" size={16} className="text-muted-foreground" />
        <span className="text-sm font-medium text-foreground">{enquiry?.property?.name}</span>
        <span className="text-sm text-muted-foreground">•</span>
        <span className="text-sm text-muted-foreground">{enquiry?.property?.location}</span>
      </div>
      {/* Message Preview */}
      <div className="mb-3">
        <p className="text-sm text-foreground line-clamp-2">
          {enquiry?.message}
        </p>
      </div>
      {/* Expanded Content */}
      {isExpanded && (
        <div className="space-y-3 border-t border-border pt-3">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-muted-foreground">Phone:</span>
              <span className="ml-2 text-foreground">{enquiry?.student?.phone}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Email:</span>
              <span className="ml-2 text-foreground">{enquiry?.student?.email}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Budget:</span>
              <span className="ml-2 text-foreground font-mono">₹{enquiry?.budget?.toLocaleString('en-IN')}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Move-in:</span>
              <span className="ml-2 text-foreground">{enquiry?.moveInDate}</span>
            </div>
          </div>
          
          {enquiry?.requirements && (
            <div>
              <span className="text-sm text-muted-foreground">Requirements:</span>
              <p className="text-sm text-foreground mt-1">{enquiry?.requirements}</p>
            </div>
          )}
        </div>
      )}
      {/* Action Buttons */}
      <div className="flex space-x-2 mt-3">
        <Button
          variant="default"
          size="sm"
          iconName="MessageSquare"
          iconPosition="left"
          loading={isResponding}
          onClick={handleRespond}
          className="flex-1"
        >
          Respond
        </Button>
        <Button
          variant="outline"
          size="sm"
          iconName="Phone"
          iconPosition="left"
          onClick={() => onContact(enquiry?.student)}
          className="flex-1"
        >
          Call
        </Button>
        {enquiry?.status === 'new' && (
          <Button
            variant="ghost"
            size="sm"
            iconName="Check"
            onClick={() => onMarkRead(enquiry?.id)}
          >
            Mark Read
          </Button>
        )}
      </div>
    </div>
  );
};

export default EnquiryCard;