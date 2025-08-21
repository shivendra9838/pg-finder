import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import PropertyHeader from './components/PropertyHeader';
import ImageGallery from './components/ImageGallery';
import PropertyDescription from './components/PropertyDescription';
import AmenitiesSection from './components/AmenitiesSection';
import LocationMap from './components/LocationMap';
import ReviewsSection from './components/ReviewsSection';
import PropertyActionPanel from '../../components/ui/PropertyActionPanel';
import { useAuth } from '../../contexts/AuthContext';
import PGService from '../../services/pgService';
import FavoritesService from '../../services/favoritesService';
import EnquiryService from '../../services/enquiryService';
import ReviewService from '../../services/reviewService';

const PGPropertyDetailPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, userProfile } = useAuth();
  const [property, setProperty] = useState(null);
  const [isFavorited, setIsFavorited] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [ratingSummary, setRatingSummary] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [enquiryModal, setEnquiryModal] = useState(false);

  const propertyId = location?.state?.pgId;

  useEffect(() => {
    if (propertyId) {
      loadPropertyData();
    } else {
      setError('Property not found');
      setIsLoading(false);
    }
  }, [propertyId, user]);

  const loadPropertyData = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Load property details
      const propertyData = await PGService?.getPropertyById(propertyId);
      setProperty(propertyData);

      // Load additional data in parallel
      const promises = [
        ReviewService?.getPropertyReviews(propertyId),
        ReviewService?.getPropertyRatingSummary(propertyId)
      ];

      // If user is logged in, also check favorite status
      if (user) {
        promises?.push(FavoritesService?.isFavorite(user?.id, propertyId));
      }

      const [reviewsData, ratingSummaryData, favoriteStatus] = await Promise.all(promises);

      setReviews(reviewsData);
      setRatingSummary(ratingSummaryData);
      
      if (user) {
        setIsFavorited(favoriteStatus);
      }
    } catch (error) {
      setError('Failed to load property details');
      console.error('Property loading error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFavoriteToggle = async () => {
    if (!user) {
      navigate('/user-authentication-login-register');
      return;
    }

    try {
      const result = await FavoritesService?.toggleFavorite(user?.id, propertyId);
      setIsFavorited(result?.isFavorite);
    } catch (error) {
      setError('Failed to update favorites');
      console.error('Favorite toggle error:', error);
    }
  };

  const handleEnquiry = async (enquiryData) => {
    if (!user) {
      navigate('/user-authentication-login-register');
      return;
    }

    try {
      const enquiry = {
        property_id: propertyId,
        student_id: user?.id,
        message: enquiryData?.message,
        phone: enquiryData?.phone || userProfile?.phone,
        preferred_visit_date: enquiryData?.preferred_visit_date,
        preferred_visit_time: enquiryData?.preferred_visit_time
      };

      await EnquiryService?.createEnquiry(enquiry);
      setEnquiryModal(false);
      
      // Show success message
      setError(null);
      // You could show a success toast here instead
      
    } catch (error) {
      setError('Failed to send enquiry');
      console.error('Enquiry error:', error);
    }
  };

  const handleCallOwner = () => {
    if (!property?.owner_phone) {
      setError('Owner contact not available');
      return;
    }

    // Open phone dialer
    window.open(`tel:${property?.owner_phone}`);
  };

  const handleShare = async () => {
    const shareData = {
      title: property?.name || 'PG Property',
      text: `Check out this PG property: ${property?.name}`,
      url: window.location?.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard?.writeText(window.location?.href);
        // You could show a "Copied!" message here
      }
    } catch (error) {
      console.error('Share error:', error);
    }
  };

  const handleBackClick = () => {
    navigate(-1); // Go back to previous page
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header user={userProfile} />
        <main className="pt-16 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <span className="ml-3 text-muted-foreground">Loading property details...</span>
            </div>
          </div>
        </main>
        <BottomTabNavigation user={userProfile} />
      </div>
    );
  }

  // Error state
  if (error && !property) {
    return (
      <div className="min-h-screen bg-background">
        <Header user={userProfile} />
        <main className="pt-16 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-center py-20">
              <p className="text-destructive mb-4">{error}</p>
              <button
                onClick={() => navigate('/student-dashboard')}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </main>
        <BottomTabNavigation user={userProfile} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header user={userProfile} />
      <main className="pt-16 pb-20">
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

          <div className="space-y-6">
            {/* Property Header */}
            <PropertyHeader
              property={property}
              isFavorited={isFavorited}
              onFavoriteToggle={handleFavoriteToggle}
              onShare={handleShare}
              onBackClick={handleBackClick}
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Image Gallery */}
                <ImageGallery
                  images={property?.images || []}
                  propertyName={property?.name}
                />

                {/* Property Description */}
                <PropertyDescription
                  property={property}
                />

                {/* Amenities */}
                <AmenitiesSection
                  amenities={property?.amenities || []}
                />

                {/* Location Map */}
                <LocationMap
                  property={property}
                />

                {/* Reviews */}
                <ReviewsSection
                  reviews={reviews}
                  ratingSummary={ratingSummary}
                  propertyId={propertyId}
                  user={userProfile}
                  onReviewAdded={loadPropertyData}
                />
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                {/* Action Panel */}
                <PropertyActionPanel
                  property={property}
                  user={userProfile}
                  isFavorited={isFavorited}
                  onFavoriteToggle={handleFavoriteToggle}
                  onEnquiry={() => setEnquiryModal(true)}
                  onCall={handleCallOwner}
                  onShare={handleShare}
                />

                {/* Owner Info */}
                {property?.owner_name && (
                  <div className="bg-card border border-border rounded-lg p-4">
                    <h3 className="font-semibold text-foreground mb-3">Property Owner</h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Name</span>
                        <span className="text-sm font-medium">{property?.owner_name}</span>
                      </div>
                      {property?.owner_phone && (
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Phone</span>
                          <a 
                            href={`tel:${property?.owner_phone}`}
                            className="text-sm font-medium text-primary hover:underline"
                          >
                            {property?.owner_phone}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Quick Stats */}
                <div className="bg-card border border-border rounded-lg p-4">
                  <h3 className="font-semibold text-foreground mb-3">Quick Info</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Property Type</span>
                      <span className="font-medium capitalize">{property?.property_type?.replace('_', ' ')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Available Beds</span>
                      <span className="font-medium">{property?.available_beds} / {property?.total_beds}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Security Deposit</span>
                      <span className="font-medium">₹{property?.security_deposit?.toLocaleString('en-IN')}</span>
                    </div>
                    {property?.nearby_university && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Distance</span>
                        <span className="font-medium">{property?.distance_from_university}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enquiry Modal */}
        {enquiryModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-background rounded-lg p-6 w-full max-w-md">
              <h2 className="text-lg font-semibold mb-4">Send Enquiry</h2>
              <EnquiryForm
                property={property}
                user={userProfile}
                onSubmit={handleEnquiry}
                onCancel={() => setEnquiryModal(false)}
              />
            </div>
          </div>
        )}
      </main>
      <BottomTabNavigation user={userProfile} />
    </div>
  );
};

// Simple enquiry form component
const EnquiryForm = ({ property, user, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    message: '',
    phone: user?.phone || '',
    preferred_visit_date: '',
    preferred_visit_time: ''
  });

  const handleSubmit = (e) => {
    e?.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Message</label>
        <textarea
          value={formData?.message}
          onChange={(e) => setFormData(prev => ({...prev, message: e?.target?.value}))}
          placeholder="I'm interested in this property..."
          className="w-full p-2 border border-border rounded-md text-sm"
          rows={3}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Phone</label>
        <input
          type="tel"
          value={formData?.phone}
          onChange={(e) => setFormData(prev => ({...prev, phone: e?.target?.value}))}
          className="w-full p-2 border border-border rounded-md text-sm"
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium mb-1">Visit Date</label>
          <input
            type="date"
            value={formData?.preferred_visit_date}
            onChange={(e) => setFormData(prev => ({...prev, preferred_visit_date: e?.target?.value}))}
            className="w-full p-2 border border-border rounded-md text-sm"
            min={new Date()?.toISOString()?.split('T')?.[0]}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1">Visit Time</label>
          <input
            type="time"
            value={formData?.preferred_visit_time}
            onChange={(e) => setFormData(prev => ({...prev, preferred_visit_time: e?.target?.value}))}
            className="w-full p-2 border border-border rounded-md text-sm"
          />
        </div>
      </div>
      <div className="flex space-x-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-2 border border-border rounded-md text-sm hover:bg-muted"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm hover:bg-primary/90"
        >
          Send Enquiry
        </button>
      </div>
    </form>
  );
};

export default PGPropertyDetailPage;