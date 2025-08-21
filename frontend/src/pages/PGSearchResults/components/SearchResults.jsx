import React from 'react';
import { useNavigate } from 'react-router-dom';

const PGCard = ({ property, onFavorite, onEnquiry, viewMode = 'grid' }) => {
  const navigate = useNavigate();
  
  const handleCardClick = () => {
    navigate('/pg-property-detail-page', { state: { pgId: property.id } });
  };

  const primaryImage = property.images?.find(img => img.is_primary)?.image_url || 
                      property.images?.[0]?.image_url || 
                      '/api/placeholder/300/200';

  const isGridView = viewMode === 'grid';

  return (
    <div className={`bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow ${isGridView ? 'cursor-pointer' : ''}`}
         onClick={isGridView ? handleCardClick : undefined}>
      <div className={`${isGridView ? 'block' : 'flex'}`}>
        {/* Image */}
        <div className={`relative ${isGridView ? 'h-48 w-full' : 'h-48 w-72 flex-shrink-0'}`}>
          <img
            src={primaryImage}
            alt={property.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = '/api/placeholder/300/200';
            }}
          />
          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onFavorite(property.id);
            }}
            className={`absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white transition-colors ${
              property.isFavorited ? 'text-red-500' : 'text-gray-400'
            }`}
          >
            <svg className="w-5 h-5" fill={property.isFavorited ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
          {/* Property Type Badge */}
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-md capitalize">
              {property.property_type?.replace('_', ' ')}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className={`p-4 ${isGridView ? '' : 'flex-1'}`}>
          <div className="flex items-start justify-between mb-2">
            <h3 className={`font-semibold text-foreground ${isGridView ? 'text-lg' : 'text-xl'} line-clamp-2`}>
              {property.name}
            </h3>
            {property.average_rating > 0 && (
              <div className="flex items-center space-x-1 flex-shrink-0 ml-2">
                <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                </svg>
                <span className="text-sm font-medium text-foreground">{property.average_rating}</span>
                <span className="text-xs text-muted-foreground">({property.total_reviews})</span>
              </div>
            )}
          </div>

          <div className="space-y-2 mb-4">
            <p className="text-sm text-muted-foreground line-clamp-1">
              📍 {property.address}, {property.city}
            </p>
            {property.nearby_university && (
              <p className="text-sm text-muted-foreground">
                🎓 Near {property.nearby_university}
              </p>
            )}
            <div className="flex items-center justify-between">
              <div className="flex items-baseline space-x-1">
                <span className="text-xl font-bold text-foreground">
                  ₹{property.rent_per_month?.toLocaleString('en-IN')}
                </span>
                <span className="text-sm text-muted-foreground">/month</span>
              </div>
              {property.available_beds !== undefined && (
                <span className="text-sm text-muted-foreground">
                  {property.available_beds} beds available
                </span>
              )}
            </div>
          </div>

          {/* Amenities */}
          {property.amenities?.length > 0 && (
            <div className="mb-4">
              <div className="flex flex-wrap gap-1">
                {property.amenities.slice(0, 3).map((amenity, index) => (
                  <span key={index} className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
                    {amenity.name || amenity}
                  </span>
                ))}
                {property.amenities.length > 3 && (
                  <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
                    +{property.amenities.length - 3} more
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className={`flex gap-2 ${isGridView ? '' : 'mt-4'}`}>
            {!isGridView && (
              <button
                onClick={handleCardClick}
                className="flex-1 px-4 py-2 border border-border rounded-md hover:bg-muted transition-colors text-sm font-medium"
              >
                View Details
              </button>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEnquiry(property.id);
              }}
              className={`px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium ${
                isGridView ? 'w-full' : 'flex-shrink-0'
              }`}
            >
              Contact Owner
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const SearchResults = ({ properties, viewMode, isLoading, onFavorite, onEnquiry }) => {
  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center space-x-2 text-muted-foreground">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
          <span>Loading properties...</span>
        </div>
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
            <svg className="w-12 h-12 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No properties found</h3>
          <p className="text-muted-foreground mb-4">
            Try adjusting your search criteria or filters to find more properties.
          </p>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>• Try searching in nearby areas</p>
            <p>• Increase your budget range</p>
            <p>• Remove some amenity filters</p>
          </div>
        </div>
      </div>
    );
  }

  const gridClasses = viewMode === 'grid' 
    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
    : 'space-y-4';

  return (
    <div className={gridClasses}>
      {properties.map(property => (
        <PGCard
          key={property.id}
          property={property}
          onFavorite={onFavorite}
          onEnquiry={onEnquiry}
          viewMode={viewMode}
        />
      ))}
    </div>
  );
};

export default SearchResults;