import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import HeroSection from './components/HeroSection';
import QuickFilters from './components/QuickFilters';
import PGCard from './components/PGCard';
import RecommendationsCarousel from './components/RecommendationsCarousel';
import BookingStatusPanel from './components/BookingStatusPanel';
import RecentSearches from './components/RecentSearches';
import OnboardingPrompt from './components/OnboardingPrompt';
import InteractiveMap from './components/InteractiveMap';
import { useAuth } from '../../contexts/AuthContext';
import PGService from '../../services/pgService';
import FavoritesService from '../../services/favoritesService';
import BookingService from '../../services/bookingService';


const StudentDashboard = () => {
  const navigate = useNavigate();
  const { user, userProfile } = useAuth();
  const [activeFilters, setActiveFilters] = useState({
    amenities: [],
    priceRange: null
  });
  const [searchResults, setSearchResults] = useState([]);
  const [properties, setProperties] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      setShowOnboarding(!userProfile?.university || !userProfile?.preferred_location);
      loadInitialData();
    }
  }, [user, userProfile]);

  const loadInitialData = async () => {
    if (!user) return;

    setIsLoading(true);
    try {
      // Load properties, favorites, and bookings in parallel
      const [propertiesData, favoriteIdsData, bookingsData] = await Promise.all([
        PGService?.getProperties(),
        FavoritesService?.getFavoriteIds(user?.id),
        BookingService?.getStudentBookings(user?.id)
      ]);

      setProperties(propertiesData);
      setFavoriteIds(favoriteIdsData);
      setBookings(bookingsData);
    } catch (error) {
      setError('Failed to load dashboard data');
      console.error('Dashboard loading error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLocationSearch = async (location) => {
    if (!location?.trim()) return;

    setIsLoading(true);
    setError(null);
    
    try {
      const filters = {
        city: location,
        ...activeFilters
      };
      
      const results = await PGService?.getProperties(filters);
      setSearchResults(results);
      
      // Save search history if user is logged in
      if (user) {
        // You can implement search history saving here
        const newSearch = { query: location, filters: Object.keys(activeFilters)?.length };
        setRecentSearches(prev => [newSearch, ...prev?.slice(0, 2)]);
      }
    } catch (error) {
      setError('Failed to search properties');
      console.error('Search error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilterChange = (type, value) => {
    if (type === 'clear') {
      setActiveFilters({ amenities: [], priceRange: null });
      setSearchResults([]);
      return;
    }

    if (type === 'amenities') {
      setActiveFilters(prev => ({
        ...prev,
        amenities: prev?.amenities?.includes(value)
          ? prev?.amenities?.filter(a => a !== value)
          : [...prev?.amenities, value]
      }));
    } else if (type === 'priceRange') {
      setActiveFilters(prev => ({
        ...prev,
        priceRange: value
      }));
    }
  };

  const handleFavorite = async (pgId) => {
    if (!user) {
      navigate('/user-authentication-login-register');
      return;
    }

    try {
      const result = await FavoritesService?.toggleFavorite(user?.id, pgId);
      
      if (result?.isFavorite) {
        setFavoriteIds(prev => [...prev, pgId]);
      } else {
        setFavoriteIds(prev => prev?.filter(id => id !== pgId));
      }

      // Update properties list to reflect favorite status
      setProperties(prev => prev?.map(prop => 
        prop?.id === pgId ? { ...prop, isFavorited: result?.isFavorite } : prop
      ));
      
      setSearchResults(prev => prev?.map(prop => 
        prop?.id === pgId ? { ...prop, isFavorited: result?.isFavorite } : prop
      ));
    } catch (error) {
      setError('Failed to update favorites');
      console.error('Favorite error:', error);
    }
  };

  const handleEnquiry = async (pgId) => {
    if (!user) {
      navigate('/user-authentication-login-register');
      return;
    }

    try {
      // For now, navigate to property detail page where they can make enquiry
      navigate('/pg-property-detail-page', { state: { pgId } });
    } catch (error) {
      setError('Failed to create enquiry');
      console.error('Enquiry error:', error);
    }
  };

  const handleOnboardingComplete = async (data) => {
    if (!user) return;

    try {
      // Update user profile with onboarding data
      // This would typically call updateProfile from AuthContext
      setShowOnboarding(false);
      
      // Reload data with new preferences
      loadInitialData();
    } catch (error) {
      setError('Failed to save preferences');
      console.error('Onboarding error:', error);
    }
  };

  const handleSearchSelect = (search) => {
    handleLocationSearch(search?.query);
  };

  const handleClearSearches = () => {
    setRecentSearches([]);
  };

  // Add favorite status to properties
  const enrichedProperties = properties?.map(pg => ({
    ...pg,
    isFavorited: favoriteIds?.includes(pg?.id)
  }));

  const enrichedSearchResults = searchResults?.map(pg => ({
    ...pg,
    isFavorited: favoriteIds?.includes(pg?.id)
  }));

  // Filter properties based on active filters
  const filteredProperties = enrichedProperties?.filter(pg => {
    // Apply amenity filters
    if (activeFilters?.amenities?.length > 0) {
      const pgAmenityNames = pg?.amenities?.map(amenity => amenity?.name?.toLowerCase()) || [];
      const hasRequiredAmenities = activeFilters?.amenities?.every(amenity => 
        pgAmenityNames?.some(pgAmenity => pgAmenity?.includes(amenity?.toLowerCase()))
      );
      if (!hasRequiredAmenities) return false;
    }

    // Apply price range filter
    if (activeFilters?.priceRange) {
      const [min, max] = activeFilters?.priceRange;
      if (pg?.rent_per_month < min || pg?.rent_per_month > max) return false;
    }

    return true;
  }) || [];

  const recommendedPGs = filteredProperties?.slice(0, 6) || [];
  const nearbyPGs = filteredProperties?.filter(pg => {
    const distance = parseFloat(pg?.distance_from_university?.split(' ')?.[0]) || 0;
    return distance <= 2;
  }) || [];
  const budgetFriendlyPGs = filteredProperties?.filter(pg => pg?.rent_per_month <= 10000) || [];

  return (
    <div className="min-h-screen bg-background">
      <Header user={userProfile} notifications={bookings?.filter(b => b?.status === 'pending')?.length || 0} />
      <main className="pt-16 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Onboarding Prompt */}
              {showOnboarding && user && (
                <OnboardingPrompt
                  user={userProfile}
                  onComplete={handleOnboardingComplete}
                  onDismiss={() => setShowOnboarding(false)}
                />
              )}

              {/* Hero Section */}
              <HeroSection
                user={userProfile}
                onLocationSearch={handleLocationSearch}
              />

              {/* Quick Filters */}
              <QuickFilters
                activeFilters={activeFilters}
                onFilterChange={handleFilterChange}
              />

              {/* Recent Searches */}
              {recentSearches?.length > 0 && (
                <RecentSearches
                  searches={recentSearches}
                  onSearchSelect={handleSearchSelect}
                  onClearSearches={handleClearSearches}
                />
              )}

              {/* Interactive Map */}
              {userProfile?.university && nearbyPGs?.length > 0 && (
                <InteractiveMap
                  selectedUniversity={userProfile?.university}
                  nearbyPGs={nearbyPGs}
                  onPGSelect={(pg) => navigate('/pg-property-detail-page', { state: { pgId: pg?.id } })}
                />
              )}

              {/* Search Results */}
              {enrichedSearchResults?.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-4">
                    Search Results ({enrichedSearchResults?.length})
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {enrichedSearchResults?.map(pg => (
                      <PGCard
                        key={pg?.id}
                        pg={pg}
                        user={userProfile}
                        onFavorite={handleFavorite}
                        onEnquiry={handleEnquiry}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Recommendations Carousel */}
              {recommendedPGs?.length > 0 && (
                <RecommendationsCarousel
                  pgs={recommendedPGs}
                  user={userProfile}
                  onFavorite={handleFavorite}
                  onEnquiry={handleEnquiry}
                  title="Recommended for You"
                />
              )}

              {/* Nearby PGs */}
              {nearbyPGs?.length > 0 && (
                <RecommendationsCarousel
                  pgs={nearbyPGs}
                  user={userProfile}
                  onFavorite={handleFavorite}
                  onEnquiry={handleEnquiry}
                  title="Near Your University"
                />
              )}

              {/* Budget Friendly */}
              {budgetFriendlyPGs?.length > 0 && (
                <RecommendationsCarousel
                  pgs={budgetFriendlyPGs}
                  user={userProfile}
                  onFavorite={handleFavorite}
                  onEnquiry={handleEnquiry}
                  title="Budget Friendly Options"
                />
              )}

              {/* Loading State */}
              {isLoading && (
                <div className="text-center py-8">
                  <div className="inline-flex items-center space-x-2 text-muted-foreground">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                    <span>Loading PG data...</span>
                  </div>
                </div>
              )}

              {/* No Results State */}
              {!isLoading && enrichedSearchResults?.length === 0 && searchResults?.length === 0 && filteredProperties?.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No PG properties found. Try adjusting your filters.</p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Booking Status Panel */}
              {user && bookings?.length > 0 && (
                <BookingStatusPanel
                  bookings={bookings}
                  user={userProfile}
                />
              )}

              {/* Quick Stats */}
              {user && (
                <div className="bg-card border border-border rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Your Activity</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Favorites</span>
                      <span className="text-sm font-medium text-foreground">
                        {favoriteIds?.length || 0}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Enquiries</span>
                      <span className="text-sm font-medium text-foreground">
                        {bookings?.length || 0}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Visits Scheduled</span>
                      <span className="text-sm font-medium text-foreground">
                        {bookings?.filter(b => b?.visit_date)?.length || 0}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Login Prompt for Non-authenticated Users */}
              {!user && (
                <div className="bg-card border border-border rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Join PG Finder</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Sign up to save favorites, book visits, and get personalized recommendations.
                  </p>
                  <button
                    onClick={() => navigate('/user-authentication-login-register')}
                    className="w-full bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    Sign Up / Login
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <BottomTabNavigation user={userProfile} notifications={bookings?.filter(b => b?.status === 'pending')?.length || 0} />
    </div>
  );
};

export default StudentDashboard;