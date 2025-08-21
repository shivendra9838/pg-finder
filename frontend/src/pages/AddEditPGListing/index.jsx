import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Header from '../../components/ui/Header';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import BasicDetailsForm from './components/BasicDetailsForm';
import LocationForm from './components/LocationForm';
import AmenitiesForm from './components/AmenitiesForm';
import ImagesForm from './components/ImagesForm';
import RulesAndPoliciesForm from './components/RulesAndPoliciesForm';
import ReviewAndSubmit from './components/ReviewAndSubmit';
import PGService from '../../services/pgService';

const AddEditPGListing = () => {
  const navigate = useNavigate();
  const { id: propertyId } = useParams();
  const { user, userProfile } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  
  const isEditMode = Boolean(propertyId);

  // Form data state
  const [formData, setFormData] = useState({
    // Basic Details
    name: '',
    property_type: 'boys',
    description: '',
    total_beds: 1,
    available_beds: 1,
    rent_per_month: 0,
    security_deposit: 0,
    
    // Location
    address: '',
    city: '',
    state: '',
    pincode: '',
    nearby_university: '',
    distance_from_university: '',
    
    // Amenities
    amenities: [],
    
    // Images
    property_images: [],
    
    // Rules and Policies
    house_rules: '',
    guest_policy: '',
    smoking_policy: 'not_allowed',
    alcohol_policy: 'not_allowed',
    check_in_time: '',
    check_out_time: '',
    cancellation_policy: 'flexible',
    
    // Additional Info
    contact_phone: '',
    contact_email: '',
    is_active: true
  });

  const steps = [
    { id: 0, title: 'Basic Details', component: BasicDetailsForm },
    { id: 1, title: 'Location', component: LocationForm },
    { id: 2, title: 'Amenities', component: AmenitiesForm },
    { id: 3, title: 'Images', component: ImagesForm },
    { id: 4, title: 'Rules & Policies', component: RulesAndPoliciesForm },
    { id: 5, title: 'Review & Submit', component: ReviewAndSubmit }
  ];

  // Redirect if user is not a PG owner
  useEffect(() => {
    if (userProfile && userProfile.role !== 'pg_owner') {
      navigate('/student-dashboard');
      return;
    }
  }, [userProfile, navigate]);

  // Load existing property data in edit mode
  useEffect(() => {
    if (isEditMode && propertyId) {
      loadPropertyData();
    }
  }, [isEditMode, propertyId]);

  const loadPropertyData = async () => {
    setIsLoading(true);
    try {
      const property = await PGService.getPropertyById(propertyId);
      
      // Populate form data with existing property data
      setFormData({
        name: property.name || '',
        property_type: property.property_type || 'boys',
        description: property.description || '',
        total_beds: property.total_beds || 1,
        available_beds: property.available_beds || 1,
        rent_per_month: property.rent_per_month || 0,
        security_deposit: property.security_deposit || 0,
        address: property.address || '',
        city: property.city || '',
        state: property.state || '',
        pincode: property.pincode || '',
        nearby_university: property.nearby_university || '',
        distance_from_university: property.distance_from_university || '',
        amenities: property.amenities?.map(a => a.id || a) || [],
        property_images: property.images || [],
        house_rules: property.house_rules || '',
        guest_policy: property.guest_policy || '',
        smoking_policy: property.smoking_policy || 'not_allowed',
        alcohol_policy: property.alcohol_policy || 'not_allowed',
        check_in_time: property.check_in_time || '',
        check_out_time: property.check_out_time || '',
        cancellation_policy: property.cancellation_policy || 'flexible',
        contact_phone: property.contact_phone || userProfile?.phone || '',
        contact_email: property.contact_email || userProfile?.email || user?.email || '',
        is_active: property.is_active !== false
      });
    } catch (error) {
      setError('Failed to load property data');
      console.error('Load property error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormDataChange = (newData) => {
    setFormData(prev => ({ ...prev, ...newData }));
  };

  const handleNextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (stepIndex) => {
    setCurrentStep(stepIndex);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const submissionData = {
        ...formData,
        owner_id: user.id,
        updated_at: new Date().toISOString()
      };

      if (!isEditMode) {
        submissionData.created_at = new Date().toISOString();
      }

      let result;
      if (isEditMode) {
        result = await PGService.updateProperty(propertyId, submissionData);
        setSuccessMessage('Property updated successfully!');
      } else {
        result = await PGService.createProperty(submissionData);
        setSuccessMessage('Property listed successfully!');
      }

      // Redirect to owner dashboard after a delay
      setTimeout(() => {
        navigate('/pg-owner-dashboard');
      }, 2000);
      
    } catch (error) {
      setError(isEditMode ? 'Failed to update property' : 'Failed to create property');
      console.error('Submit error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const validateStep = (stepIndex) => {
    switch (stepIndex) {
      case 0: // Basic Details
        return formData.name && formData.property_type && formData.rent_per_month > 0;
      case 1: // Location
        return formData.address && formData.city && formData.state && formData.pincode;
      case 2: // Amenities
        return true; // Amenities are optional
      case 3: // Images
        return formData.property_images?.length > 0;
      case 4: // Rules & Policies
        return true; // Optional step
      default:
        return true;
    }
  };

  const CurrentStepComponent = steps[currentStep].component;

  if (isLoading && isEditMode && !formData.name) {
    return (
      <div className="min-h-screen bg-background">
        <Header user={userProfile} />
        <main className="pt-16 pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-muted-foreground">Loading property data...</p>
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {isEditMode ? 'Edit Property Listing' : 'Add New Property Listing'}
            </h1>
            <p className="text-muted-foreground">
              {isEditMode ? 'Update your property details below' : 'Fill in the details to list your PG property'}
            </p>
          </div>

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <button
                    onClick={() => handleStepClick(index)}
                    className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                      index <= currentStep
                        ? 'bg-primary border-primary text-primary-foreground'
                        : validateStep(index)
                          ? 'border-green-500 bg-green-50 text-green-600'
                          : 'border-border bg-background text-muted-foreground'
                    }`}
                  >
                    {index < currentStep ? (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <span className="text-sm font-medium">{index + 1}</span>
                    )}
                  </button>
                  {index < steps.length - 1 && (
                    <div className={`w-12 h-1 mx-2 ${index < currentStep ? 'bg-primary' : 'bg-border'}`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2">
              {steps.map((step, index) => (
                <div key={step.id} className="text-center" style={{ width: '120px' }}>
                  <span className={`text-sm ${index <= currentStep ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                    {step.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <p className="text-destructive text-sm">{error}</p>
            </div>
          )}

          {/* Success Message */}
          {successMessage && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 text-sm">{successMessage}</p>
            </div>
          )}

          {/* Step Content */}
          <div className="bg-card border border-border rounded-lg p-8 mb-8">
            <CurrentStepComponent
              formData={formData}
              onChange={handleFormDataChange}
              isEditMode={isEditMode}
            />
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between">
            <button
              onClick={handlePreviousStep}
              disabled={currentStep === 0}
              className={`px-6 py-2 border border-border rounded-md transition-colors ${
                currentStep === 0
                  ? 'text-muted-foreground cursor-not-allowed'
                  : 'text-foreground hover:bg-muted'
              }`}
            >
              Previous
            </button>

            <div className="flex space-x-4">
              <button
                onClick={() => navigate('/pg-owner-dashboard')}
                className="px-6 py-2 border border-border rounded-md text-foreground hover:bg-muted transition-colors"
              >
                Cancel
              </button>

              {currentStep === steps.length - 1 ? (
                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="px-8 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  {isLoading && <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground"></div>}
                  <span>{isEditMode ? 'Update Property' : 'Publish Property'}</span>
                </button>
              ) : (
                <button
                  onClick={handleNextStep}
                  disabled={!validateStep(currentStep)}
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              )}
            </div>
          </div>
        </div>
      </main>

      <BottomTabNavigation user={userProfile} />
    </div>
  );
};

export default AddEditPGListing;