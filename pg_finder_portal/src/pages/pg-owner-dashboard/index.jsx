import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import StatsCard from './components/StatsCard';
import PropertyCard from './components/PropertyCard';
import EnquiryCard from './components/EnquiryCard';
import BookingCalendar from './components/BookingCalendar';
import ActivityFeed from './components/ActivityFeed';
import RevenueChart from './components/RevenueChart';
import { useAuth } from '../../contexts/AuthContext';
import PGService from '../../services/pgService';
import EnquiryService from '../../services/enquiryService';
import BookingService from '../../services/bookingService';

const PGOwnerDashboard = () => {
  const navigate = useNavigate();
  const { user, userProfile } = useAuth();
  const [properties, setProperties] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [enquirySummary, setEnquirySummary] = useState({});
  const [bookingSummary, setBookingSummary] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState('this_month');

  // Redirect if user is not a PG owner
  useEffect(() => {
    if (userProfile && userProfile?.role !== 'pg_owner') {
      navigate('/student-dashboard');
    }
  }, [userProfile, navigate]);

  useEffect(() => {
    if (user && userProfile?.role === 'pg_owner') {
      loadDashboardData();
    }
  }, [user, userProfile]);

  const loadDashboardData = async () => {
    if (!user) return;

    setIsLoading(true);
    setError(null);

    try {
      // Load all dashboard data in parallel
      const [
        propertiesData,
        enquiriesData,
        bookingsData,
        enquirySummaryData,
        bookingSummaryData
      ] = await Promise.all([
        PGService?.getMyProperties(user?.id),
        EnquiryService?.getOwnerEnquiries(user?.id),
        BookingService?.getOwnerBookings(user?.id),
        EnquiryService?.getEnquiriesSummary(user?.id),
        BookingService?.getBookingsSummary(user?.id)
      ]);

      setProperties(propertiesData);
      setEnquiries(enquiriesData);
      setBookings(bookingsData);
      setEnquirySummary(enquirySummaryData);
      setBookingSummary(bookingSummaryData);
    } catch (error) {
      setError('Failed to load dashboard data');
      console.error('Dashboard loading error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEnquiryResponse = async (enquiryId, response) => {
    try {
      await EnquiryService?.respondToEnquiry(enquiryId, response);
      // Refresh enquiries data
      const updatedEnquiries = await EnquiryService?.getOwnerEnquiries(user?.id);
      const updatedSummary = await EnquiryService?.getEnquiriesSummary(user?.id);
      setEnquiries(updatedEnquiries);
      setEnquirySummary(updatedSummary);
    } catch (error) {
      setError('Failed to respond to enquiry');
      console.error('Enquiry response error:', error);
    }
  };

  const handleBookingStatusUpdate = async (bookingId, status, notes = '') => {
    try {
      await BookingService?.updateBookingStatus(bookingId, status, notes);
      // Refresh bookings data
      const updatedBookings = await BookingService?.getOwnerBookings(user?.id);
      const updatedSummary = await BookingService?.getBookingsSummary(user?.id);
      setBookings(updatedBookings);
      setBookingSummary(updatedSummary);
    } catch (error) {
      setError('Failed to update booking status');
      console.error('Booking update error:', error);
    }
  };

  const handlePropertyAction = (action, propertyId) => {
    switch (action) {
      case 'edit':
        navigate(`/property/edit/${propertyId}`);
        break;
      case 'view': 
        navigate('/pg-property-detail-page', { state: { pgId: propertyId } });
        break;
      case 'delete':
        handleDeleteProperty(propertyId);
        break;
      default:
        break;
    }
  };

  const handleDeleteProperty = async (propertyId) => {
    if (!window.confirm('Are you sure you want to delete this property?')) {
      return;
    }

    try {
      await PGService?.deleteProperty(propertyId);
      setProperties(prev => prev?.filter(p => p?.id !== propertyId));
    } catch (error) {
      setError('Failed to delete property');
      console.error('Delete property error:', error);
    }
  };

  // Calculate stats for dashboard
  const stats = {
    total_properties: properties?.length || 0,
    total_beds: properties?.reduce((sum, prop) => sum + (prop?.total_beds || 0), 0) || 0,
    available_beds: properties?.reduce((sum, prop) => sum + (prop?.available_beds || 0), 0) || 0,
    total_revenue: properties?.reduce((sum, prop) => {
      const occupiedBeds = (prop?.total_beds || 0) - (prop?.available_beds || 0);
      return sum + (occupiedBeds * (prop?.rent_per_month || 0));
    }, 0) || 0,
    new_enquiries: enquirySummary?.new || 0,
    pending_bookings: bookingSummary?.pending || 0,
    confirmed_bookings: bookingSummary?.confirmed || 0
  };

  stats.occupancy_rate = stats?.total_beds > 0 ? 
    Math.round(((stats?.total_beds - stats?.available_beds) / stats?.total_beds) * 100) : 0;

  // Recent activity
  const recentActivity = [
    ...(enquiries?.slice(0, 3)?.map(e => ({
      id: e?.id,
      type: 'enquiry',
      title: `New enquiry for ${e?.property?.name}`,
      description: `${e?.student?.full_name} is interested in your property`,
      time: e?.created_at,
      status: e?.status
    })) || []),
    ...(bookings?.slice(0, 3)?.map(b => ({
      id: b?.id,
      type: 'booking',
      title: `Booking ${b?.status} for ${b?.property?.name}`,
      description: `Visit scheduled for ${b?.visit_date}`,
      time: b?.created_at,
      status: b?.status
    })) || [])
  ]?.sort((a, b) => new Date(b?.time) - new Date(a?.time))?.slice(0, 5);

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header user={userProfile} />
        <main className="pt-16 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <span className="ml-3 text-muted-foreground">Loading dashboard...</span>
            </div>
          </div>
        </main>
        <BottomTabNavigation user={userProfile} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header user={userProfile} notifications={enquirySummary?.new || 0} />
      <main className="pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {error && (
            <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <p className="text-destructive text-sm">{error}</p>
              <button 
                onClick={() => setError(null)}
                className="text-xs text-destructive/70 hover:text-destructive mt-1"
              >
                Dismiss
              </button>
            </div>
          )}

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Welcome back, {userProfile?.full_name}!
            </h1>
            <p className="text-muted-foreground">
              Here&apos;s what&apos;s happening with your properties today.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Total Properties"
              value={stats?.total_properties}
              icon="Building"
              trend="+0%"
              trendUp={true}
              change="0"
              changeType="neutral"
            />
            <StatsCard
              title="Monthly Revenue"
              value={`₹${stats?.total_revenue?.toLocaleString('en-IN')}`}
              icon="DollarSign"
              trend="+12%"
              trendUp={true}
              change="+12"
              changeType="positive"
            />
            <StatsCard
              title="New Enquiries"
              value={stats?.new_enquiries}
              icon="MessageSquare"
              trend="+5%"
              trendUp={true}
              change="+5"
              changeType="positive"
            />
            <StatsCard
              title="Occupancy Rate"
              value={`${stats?.occupancy_rate}%`}
              icon="Users"
              trend="+8%"
              trendUp={true}
              change="+8"
              changeType="positive"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Properties Section */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-foreground">Your Properties</h2>
                  <button
                    onClick={() => navigate('/property/add')}
                    className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    Add Property
                  </button>
                </div>
                
                {properties?.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {properties?.map(property => (
                      <PropertyCard
                        key={property?.id}
                        property={property}
                        onAction={handlePropertyAction}
                        onStatusToggle={() => {}}
                        onEdit={(id) => handlePropertyAction('edit', id)}
                        onViewDetails={(id) => handlePropertyAction('view', id)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-card border border-border rounded-lg">
                    <h3 className="text-lg font-medium text-foreground mb-2">No Properties Yet</h3>
                    <p className="text-muted-foreground mb-4">
                      Get started by adding your first PG property
                    </p>
                    <button
                      onClick={() => navigate('/property/add')}
                      className="bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium hover:bg-primary/90 transition-colors"
                    >
                      Add Your First Property
                    </button>
                  </div>
                )}
              </div>

              {/* Recent Enquiries */}
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-6">Recent Enquiries</h2>
                {enquiries?.length > 0 ? (
                  <div className="space-y-4">
                    {enquiries?.slice(0, 5)?.map(enquiry => (
                      <EnquiryCard
                        key={enquiry?.id}
                        enquiry={enquiry}
                        onRespond={handleEnquiryResponse}
                        onContact={() => {}}
                        onMarkRead={() => {}}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 bg-card border border-border rounded-lg">
                    <p className="text-muted-foreground">No enquiries yet</p>
                  </div>
                )}
              </div>

              {/* Revenue Chart */}
              <RevenueChart 
                selectedPeriod={selectedPeriod}
                onPeriodChange={setSelectedPeriod}
                data={properties} // You would process this for chart data
              />
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Booking Calendar */}
              <BookingCalendar 
                bookings={bookings?.filter(b => b?.visit_date)}
                onBookingUpdate={handleBookingStatusUpdate}
                onDateSelect={() => {}}
                onBookingClick={() => {}}
              />

              {/* Activity Feed */}
              <ActivityFeed 
                activities={recentActivity}
              />

              {/* Quick Actions */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => navigate('/property/add')}
                    className="w-full text-left p-3 rounded-md hover:bg-muted transition-colors"
                  >
                    <div className="font-medium text-foreground">Add New Property</div>
                    <div className="text-sm text-muted-foreground">List a new PG property</div>
                  </button>
                  
                  <button
                    onClick={() => navigate('/enquiries')}
                    className="w-full text-left p-3 rounded-md hover:bg-muted transition-colors"
                  >
                    <div className="font-medium text-foreground">View All Enquiries</div>
                    <div className="text-sm text-muted-foreground">{enquirySummary?.total} total enquiries</div>
                  </button>
                  
                  <button
                    onClick={() => navigate('/bookings')}
                    className="w-full text-left p-3 rounded-md hover:bg-muted transition-colors"
                  >
                    <div className="font-medium text-foreground">Manage Bookings</div>
                    <div className="text-sm text-muted-foreground">{bookingSummary?.total} total bookings</div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <BottomTabNavigation user={userProfile} notifications={enquirySummary?.new || 0} />
    </div>
  );
};

export default PGOwnerDashboard;