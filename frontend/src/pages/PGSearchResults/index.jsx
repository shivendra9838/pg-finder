import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import SearchFilters from './components/SearchFilters';
import SearchResults from './components/SearchResults';
import MapView from './components/MapView';
import SortOptions from './components/SortOptions';
import { useAuth } from '../../contexts/AuthContext';
import PGService from '../../services/pgService';
import FavoritesService from '../../services/favoritesService';

const PGSearchResultsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, userProfile } = useAuth();
  
  // State management
  const [properties, setProperties] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid', 'list', 'map'
  const [showFilters, setShowFilters] = useState(false);
  
  // Search and filter state
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [filters, setFilters] = useState({
    city: searchParams.get('city') || '',
    property_type: searchParams.get('type') || '',
    min_rent: parseInt(searchParams.get('min_rent') || '0'),
    max_rent: parseInt(searchParams.get('max_rent') || '50000'),
    nearby_university: searchParams.get('university') || '',
    amenities: searchParams.getAll('amenities') || [],
    sort_by: searchParams.get('sort_by') || 'created_at',
    sort_order: searchParams.get('sort_order') || 'desc'
  });
  
  // Load initial data
  useEffect(() => {
    loadSearchResults();
    if (user) {
      loadFavorites();
    }
  }, [searchQuery, filters, user]);

  // Update URL params when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (filters.city) params.set('city', filters.city);
    if (filters.property_type) params.set('type', filters.property_type);
    if (filters.min_rent > 0) params.set('min_rent', filters.min_rent.toString());
    if (filters.max_rent < 50000) params.set('max_rent', filters.max_rent.toString());
    if (filters.nearby_university) params.set('university', filters.nearby_university);
    if (filters.amenities.length > 0) {
      filters.amenities.forEach(amenity => params.append('amenities', amenity));
    }
    params.set('sort_by', filters.sort_by);
    params.set('sort_order', filters.sort_order);
    
    setSearchParams(params);
  }, [searchQuery, filters, setSearchParams]);

  const loadSearchResults = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      let results;
      if (searchQuery) {
        results = await PGService.searchProperties(searchQuery, filters);
      } else {
        results = await PGService.getProperties(filters);
      }
      setProperties(results);
    } catch (error) {
      setError('Failed to load search results');
      console.error('Search error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadFavorites = async () => {
    try {
      const favoriteIdsData = await FavoritesService.getFavoriteIds(user.id);
      setFavoriteIds(favoriteIdsData);
    } catch (error) {
      console.error('Failed to load favorites:', error);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const handleClearFilters = () => {
    setFilters({
      city: '',
      property_type: '',
      min_rent: 0,
      max_rent: 50000,
      nearby_university: '',
      amenities: [],
      sort_by: 'created_at',
      sort_order: 'desc'
    });
    setSearchQuery('');
  };

  const handleFavorite = async (pgId) => {
    if (!user) {
      navigate('/user-authentication-login-register');
      return;
    }

    try {
      const result = await FavoritesService.toggleFavorite(user.id, pgId);
      
      if (result.isFavorite) {
        setFavoriteIds(prev => [...prev, pgId]);
      } else {
        setFavoriteIds(prev => prev.filter(id => id !== pgId));
      }

      setProperties(prev => prev.map(prop => 
        prop.id === pgId ? { ...prop, isFavorited: result.isFavorite } : prop
      ));
    } catch (error) {
      setError('Failed to update favorites');
      console.error('Favorite error:', error);
    }
  };

  const handleEnquiry = (pgId) => {
    if (!user) {
      navigate('/user-authentication-login-register');
      return;
    }
    navigate('/pg-property-detail-page', { state: { pgId } });
  };

  const handleSortChange = (sortBy, sortOrder) => {
    setFilters(prev => ({
      ...prev,
      sort_by: sortBy,
      sort_order: sortOrder
    }));
  };

  // Enrich properties with favorite status
  const enrichedProperties = properties.map(pg => ({
    ...pg,
    isFavorited: favoriteIds.includes(pg.id)
  }));

  return (
    <div className="min-h-screen bg-background">
      <Header user={userProfile} />
      
      <main className="pt-16 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {searchQuery ? `Search Results for "${searchQuery}"` : 'Browse PG Properties'}
                </h1>
                <p className="text-muted-foreground">
                  {properties.length} properties found
                </p>
              </div>
              
              {/* View Mode Toggle */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'bg-card text-foreground hover:bg-muted'}`}
                >
                  <span className="sr-only">Grid view</span>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2zM9 4a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 01-1 1h-2a1 1 0 01-1-1V4zM9 10a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 01-1 1h-2a1 1 0 01-1-1v-2zM15 4a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 01-1 1h-2a1 1 0 01-1-1V4zM15 10a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 01-1 1h-2a1 1 0 01-1-1v-2z"/>
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'bg-card text-foreground hover:bg-muted'}`}
                >
                  <span className="sr-only">List view</span>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 000 2h14a1 1 0 100-2H3zM3 8a1 1 0 000 2h14a1 1 0 100-2H3zM3 12a1 1 0 100 2h14a1 1 0 100-2H3z"/>
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('map')}
                  className={`p-2 rounded-md ${viewMode === 'map' ? 'bg-primary text-primary-foreground' : 'bg-card text-foreground hover:bg-muted'}`}
                >
                  <span className="sr-only">Map view</span>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12 1.586l4.707 4.707a1 1 0 010 1.414L10 14.414 3.293 7.707a1 1 0 010-1.414L8 1.586a2 2 0 012.828 0z" clipRule="evenodd"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search by location, university, or property name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
                  className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <button
                onClick={() => handleSearch(searchQuery)}
                className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
              >
                Search
              </button>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-4 py-2 border border-border rounded-md hover:bg-muted transition-colors"
              >
                Filters
              </button>
            </div>

            {/* Sort Options */}
            <SortOptions
              currentSort={filters.sort_by}
              currentOrder={filters.sort_order}
              onSortChange={handleSortChange}
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <p className="text-destructive text-sm">{error}</p>
              <button 
                onClick={() => setError(null)}
                className="text-xs text-destructive/70 hover:text-destructive mt-1"
              >
                Dismiss
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Filters Sidebar */}
            {(showFilters || viewMode !== 'map') && (
              <div className={`${showFilters ? 'block' : 'hidden lg:block'} lg:col-span-1`}>
                <SearchFilters
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                />
              </div>
            )}

            {/* Main Content */}
            <div className={`${showFilters ? 'lg:col-span-3' : 'lg:col-span-4'}`}>
              {viewMode === 'map' ? (
                <MapView
                  properties={enrichedProperties}
                  onPropertySelect={handleEnquiry}
                  onFavorite={handleFavorite}
                />
              ) : (
                <SearchResults
                  properties={enrichedProperties}
                  viewMode={viewMode}
                  isLoading={isLoading}
                  onFavorite={handleFavorite}
                  onEnquiry={handleEnquiry}
                />
              )}
            </div>
          </div>
        </div>
      </main>

      <BottomTabNavigation user={userProfile} />
    </div>
  );
};

export default PGSearchResultsPage;