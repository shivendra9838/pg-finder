import React from 'react';

const SortOptions = ({ currentSort, currentOrder, onSortChange }) => {
  const sortOptions = [
    { value: 'created_at', label: 'Newest First' },
    { value: 'rent_per_month', label: 'Price' },
    { value: 'average_rating', label: 'Rating' },
    { value: 'name', label: 'Name' },
    { value: 'distance_from_university', label: 'Distance' }
  ];

  const handleSortChange = (sortBy) => {
    // Toggle order if same sort field, otherwise default to desc for most fields
    let newOrder = 'desc';
    if (sortBy === currentSort) {
      newOrder = currentOrder === 'desc' ? 'asc' : 'desc';
    } else if (sortBy === 'rent_per_month' || sortBy === 'name' || sortBy === 'distance_from_university') {
      newOrder = 'asc';
    }

    onSortChange(sortBy, newOrder);
  };

  const getSortIcon = (sortBy) => {
    if (sortBy !== currentSort) {
      return (
        <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
        </svg>
      );
    }

    if (currentOrder === 'asc') {
      return (
        <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
        </svg>
      );
    } else {
      return (
        <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4" />
        </svg>
      );
    }
  };

  return (
    <div className="flex items-center justify-between p-4 bg-card border border-border rounded-lg">
      <span className="text-sm font-medium text-foreground">Sort by:</span>
      <div className="flex items-center space-x-2">
        {sortOptions.map(option => (
          <button
            key={option.value}
            onClick={() => handleSortChange(option.value)}
            className={`flex items-center space-x-1 px-3 py-1 rounded-md text-sm transition-colors ${
              option.value === currentSort
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            <span>{option.label}</span>
            {getSortIcon(option.value)}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SortOptions;