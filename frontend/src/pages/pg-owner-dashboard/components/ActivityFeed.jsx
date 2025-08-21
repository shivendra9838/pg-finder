import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ActivityFeed = ({ activities = [] }) => {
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

  const getActivityIcon = (type) => {
    const icons = {
      enquiry: 'MessageSquare',
      booking: 'Calendar',
      payment: 'CreditCard',
      review: 'Star',
      property: 'Building',
      user: 'User'
    };
    return icons?.[type] || 'Bell';
  };

  const getActivityColor = (type) => {
    const colors = {
      enquiry: 'text-primary',
      booking: 'text-success',
      payment: 'text-warning',
      review: 'text-accent',
      property: 'text-secondary',
      user: 'text-muted-foreground'
    };
    return colors?.[type] || 'text-muted-foreground';
  };

  const getActivityBgColor = (type) => {
    const colors = {
      enquiry: 'bg-primary/10',
      booking: 'bg-success/10',
      payment: 'bg-warning/10',
      review: 'bg-accent/10',
      property: 'bg-secondary/10',
      user: 'bg-muted'
    };
    return colors?.[type] || 'bg-muted';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
        <button className="text-sm text-primary hover:text-primary/80 transition-colors">
          View All
        </button>
      </div>
      <div className="space-y-4">
        {activities?.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
              <Icon name="Activity" size={20} className="text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">No recent activity</p>
          </div>
        ) : (
          activities?.map((activity, index) => (
            <div key={index} className="flex items-start space-x-3">
              {/* Activity Icon */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${getActivityBgColor(activity?.type)}`}>
                <Icon 
                  name={getActivityIcon(activity?.type)} 
                  size={14} 
                  className={getActivityColor(activity?.type)}
                />
              </div>

              {/* Activity Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm text-foreground">
                      {activity?.user && (
                        <span className="font-medium">{activity?.user?.name}</span>
                      )}
                      {activity?.message}
                    </p>
                    {activity?.property && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {activity?.property}
                      </p>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                    {formatTimeAgo(activity?.timestamp)}
                  </span>
                </div>

                {/* Additional Info */}
                {activity?.amount && (
                  <div className="mt-1">
                    <span className="text-sm font-medium text-success font-mono">
                      ₹{activity?.amount?.toLocaleString('en-IN')}
                    </span>
                  </div>
                )}

                {activity?.rating && (
                  <div className="flex items-center mt-1">
                    {[...Array(5)]?.map((_, i) => (
                      <Icon
                        key={i}
                        name="Star"
                        size={12}
                        className={i < activity?.rating ? 'text-accent fill-current' : 'text-muted-foreground'}
                      />
                    ))}
                    <span className="text-xs text-muted-foreground ml-1">
                      ({activity?.rating}/5)
                    </span>
                  </div>
                )}

                {/* User Avatar for certain activities */}
                {activity?.user?.avatar && (
                  <div className="flex items-center mt-2">
                    <div className="w-6 h-6 rounded-full overflow-hidden mr-2">
                      <Image
                        src={activity?.user?.avatar}
                        alt={activity?.user?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {activity?.user?.email}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActivityFeed;