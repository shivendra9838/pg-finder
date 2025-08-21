import React from 'react';
import Icon from '../../../components/AppIcon';

const QuickFilters = ({ activeFilters, onFilterChange }) => {
  const filters = [
    { id: 'ac', label: 'AC Available', icon: 'Snowflake' },
    { id: 'wifi', label: 'WiFi', icon: 'Wifi' },
    { id: 'furnished', label: 'Furnished', icon: 'Sofa' },
    { id: 'food', label: 'Food Included', icon: 'UtensilsCrossed' },
    { id: 'parking', label: 'Parking', icon: 'Car' },
    { id: 'laundry', label: 'Laundry', icon: 'Shirt' }
  ];

  const priceRanges = [
    { id: 'budget', label: 'Under ₹8,000', range: [0, 8000] },
    { id: 'mid', label: '₹8,000 - ₹15,000', range: [8000, 15000] },
    { id: 'premium', label: 'Above ₹15,000', range: [15000, 50000] }
  ];

  return (
    <div className="space-y-4 mb-6">
      <div>
        <h3 className="text-sm font-medium text-foreground mb-3">Amenities</h3>
        <div className="flex flex-wrap gap-2">
          {filters?.map((filter) => (
            <button
              key={filter?.id}
              onClick={() => onFilterChange('amenities', filter?.id)}
              className={`
                flex items-center space-x-2 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200
                ${activeFilters?.amenities?.includes(filter?.id)
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                }
              `}
            >
              <Icon name={filter?.icon} size={16} />
              <span>{filter?.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-sm font-medium text-foreground mb-3">Price Range</h3>
        <div className="flex flex-wrap gap-2">
          {priceRanges?.map((range) => (
            <button
              key={range?.id}
              onClick={() => onFilterChange('priceRange', range?.range)}
              className={`
                px-3 py-2 rounded-full text-sm font-medium transition-all duration-200
                ${activeFilters?.priceRange?.[0] === range?.range?.[0] && activeFilters?.priceRange?.[1] === range?.range?.[1]
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                }
              `}
            >
              {range?.label}
            </button>
          ))}
        </div>
      </div>
      {(activeFilters?.amenities?.length > 0 || activeFilters?.priceRange) && (
        <div className="flex items-center justify-between pt-2">
          <span className="text-sm text-muted-foreground">
            {activeFilters?.amenities?.length || 0} amenities, 
            {activeFilters?.priceRange ? ' 1 price range' : ' all prices'}
          </span>
          <button
            onClick={() => onFilterChange('clear')}
            className="text-sm text-primary hover:text-primary/80 font-medium"
          >
            Clear All
          </button>
        </div>
      )}
    </div>
  );
};

export default QuickFilters;