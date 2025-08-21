import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentSearches = ({ searches, onSearchSelect, onClearSearches }) => {
  if (!searches || searches?.length === 0) {
    return null;
  }

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-foreground">Recent Searches</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearSearches}
          iconName="X"
          iconPosition="left"
        >
          Clear
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {searches?.map((search, index) => (
          <button
            key={index}
            onClick={() => onSearchSelect(search)}
            className="flex items-center space-x-2 px-3 py-2 bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground rounded-lg text-sm transition-colors duration-200"
          >
            <Icon name="Search" size={14} />
            <span>{search?.query}</span>
            {search?.filters && (
              <span className="text-xs bg-primary/10 text-primary px-1 rounded">
                {search?.filters} filters
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RecentSearches;