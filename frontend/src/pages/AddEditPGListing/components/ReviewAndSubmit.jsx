import React from 'react';

const ReviewAndSubmit = ({ formData, isEditMode }) => {
  const getSectionStatus = (section) => {
    switch (section) {
      case 'basic':
        return formData.name && formData.property_type && formData.rent_per_month > 0;
      case 'location':
        return formData.address && formData.city && formData.state && formData.pincode;
      case 'amenities':
        return true; // Optional
      case 'images':
        return formData.property_images?.length > 0;
      case 'rules':
        return true; // Optional
      default:
        return false;
    }
  };

  const getPropertyTypeLabel = (type) => {
    const types = {
      'boys': 'Boys PG',
      'girls': 'Girls PG',
      'co_living': 'Co-Living Space',
      'shared_apartment': 'Shared Apartment'
    };
    return types[type] || type;
  };

  const getPolicyLabel = (policy) => {
    const policies = {
      'not_allowed': 'Not Allowed',
      'allowed_in_designated_areas': 'Allowed in Designated Areas',
      'allowed_in_rooms': 'Allowed in Rooms',
      'allowed_everywhere': 'Allowed Everywhere',
      'flexible': 'Flexible',
      'moderate': 'Moderate',
      'strict': 'Strict'
    };
    return policies[policy] || policy;
  };

  const completedSections = [
    getSectionStatus('basic'),
    getSectionStatus('location'),
    getSectionStatus('images')
  ].filter(Boolean).length;

  const totalSections = 3; // Basic, Location, Images are required
  const completionPercentage = Math.round((completedSections / totalSections) * 100);

  return (
    <div>
      <h2 className="text-xl font-semibold text-foreground mb-6">Review & Submit</h2>
      
      <div className="space-y-8">
        {/* Completion Status */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-foreground">Listing Completion</h3>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
              completionPercentage === 100 
                ? 'bg-green-100 text-green-800' 
                : 'bg-yellow-100 text-yellow-800'
            }`}>
              {completionPercentage}% Complete
            </span>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Basic Details</span>
              <span className={`text-sm ${getSectionStatus('basic') ? 'text-green-600' : 'text-red-600'}`}>
                {getSectionStatus('basic') ? '✓ Complete' : '✗ Incomplete'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Location</span>
              <span className={`text-sm ${getSectionStatus('location') ? 'text-green-600' : 'text-red-600'}`}>
                {getSectionStatus('location') ? '✓ Complete' : '✗ Incomplete'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Images</span>
              <span className={`text-sm ${getSectionStatus('images') ? 'text-green-600' : 'text-red-600'}`}>
                {getSectionStatus('images') ? '✓ Complete' : '✗ Incomplete'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Amenities</span>
              <span className="text-sm text-blue-600">Optional</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Rules & Policies</span>
              <span className="text-sm text-blue-600">Optional</span>
            </div>
          </div>
        </div>

        {/* Preview Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Basic Details Preview */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-medium text-foreground mb-4">Basic Details</h3>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-muted-foreground">Property Name:</span>
                <span className="ml-2 font-medium text-foreground">{formData.name || 'Not specified'}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Type:</span>
                <span className="ml-2 font-medium text-foreground">{getPropertyTypeLabel(formData.property_type)}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Rent:</span>
                <span className="ml-2 font-medium text-foreground">₹{formData.rent_per_month?.toLocaleString('en-IN')}/month</span>
              </div>
              <div>
                <span className="text-muted-foreground">Security Deposit:</span>
                <span className="ml-2 font-medium text-foreground">₹{formData.security_deposit?.toLocaleString('en-IN')}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Beds:</span>
                <span className="ml-2 font-medium text-foreground">{formData.available_beds}/{formData.total_beds} available</span>
              </div>
            </div>
          </div>

          {/* Location Preview */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-medium text-foreground mb-4">Location</h3>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-muted-foreground">Address:</span>
                <span className="ml-2 font-medium text-foreground">{formData.address || 'Not specified'}</span>
              </div>
              <div>
                <span className="text-muted-foreground">City:</span>
                <span className="ml-2 font-medium text-foreground">{formData.city}</span>
              </div>
              <div>
                <span className="text-muted-foreground">State:</span>
                <span className="ml-2 font-medium text-foreground">{formData.state}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Pincode:</span>
                <span className="ml-2 font-medium text-foreground">{formData.pincode}</span>
              </div>
              {formData.nearby_university && (
                <div>
                  <span className="text-muted-foreground">Near:</span>
                  <span className="ml-2 font-medium text-foreground">{formData.nearby_university}</span>
                  {formData.distance_from_university && (
                    <span className="text-muted-foreground"> ({formData.distance_from_university})</span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Images Preview */}
        {formData.property_images?.length > 0 && (
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-medium text-foreground mb-4">
              Images ({formData.property_images.length})
            </h3>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {formData.property_images.slice(0, 6).map((image) => (
                <div key={image.id} className="relative">
                  <img
                    src={image.image_url}
                    alt={image.alt_text}
                    className="w-full h-16 object-cover rounded-md"
                  />
                  {image.is_primary && (
                    <div className="absolute -top-1 -right-1">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                        1
                      </span>
                    </div>
                  )}
                </div>
              ))}
              {formData.property_images.length > 6 && (
                <div className="w-full h-16 bg-muted rounded-md flex items-center justify-center text-xs text-muted-foreground">
                  +{formData.property_images.length - 6} more
                </div>
              )}
            </div>
          </div>
        )}

        {/* Amenities Preview */}
        {formData.amenities?.length > 0 && (
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-medium text-foreground mb-4">
              Amenities ({formData.amenities.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {formData.amenities.slice(0, 10).map((amenityId, index) => (
                <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary/10 text-primary">
                  Amenity {amenityId}
                </span>
              ))}
              {formData.amenities.length > 10 && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-muted text-muted-foreground">
                  +{formData.amenities.length - 10} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Rules Preview */}
        {(formData.house_rules || formData.guest_policy || formData.smoking_policy !== 'not_allowed') && (
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-medium text-foreground mb-4">Rules & Policies</h3>
            <div className="space-y-3 text-sm">
              {formData.smoking_policy && formData.smoking_policy !== 'not_allowed' && (
                <div>
                  <span className="text-muted-foreground">Smoking:</span>
                  <span className="ml-2 font-medium text-foreground">{getPolicyLabel(formData.smoking_policy)}</span>
                </div>
              )}
              {formData.alcohol_policy && formData.alcohol_policy !== 'not_allowed' && (
                <div>
                  <span className="text-muted-foreground">Alcohol:</span>
                  <span className="ml-2 font-medium text-foreground">{getPolicyLabel(formData.alcohol_policy)}</span>
                </div>
              )}
              {formData.check_out_time && (
                <div>
                  <span className="text-muted-foreground">Curfew:</span>
                  <span className="ml-2 font-medium text-foreground">{formData.check_out_time}</span>
                </div>
              )}
              <div>
                <span className="text-muted-foreground">Cancellation:</span>
                <span className="ml-2 font-medium text-foreground">{getPolicyLabel(formData.cancellation_policy)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Contact Info */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-medium text-foreground mb-4">Contact Information</h3>
          <div className="space-y-3 text-sm">
            {formData.contact_phone && (
              <div>
                <span className="text-muted-foreground">Phone:</span>
                <span className="ml-2 font-medium text-foreground">{formData.contact_phone}</span>
              </div>
            )}
            {formData.contact_email && (
              <div>
                <span className="text-muted-foreground">Email:</span>
                <span className="ml-2 font-medium text-foreground">{formData.contact_email}</span>
              </div>
            )}
          </div>
        </div>

        {/* Submission Ready Check */}
        {completionPercentage === 100 ? (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h4 className="text-lg font-medium text-green-900">Ready to {isEditMode ? 'Update' : 'Publish'}!</h4>
                <p className="text-green-800">
                  Your property listing is complete and ready to {isEditMode ? 'be updated' : 'go live'}. Students will be able to find and contact you about this property.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <svg className="w-6 h-6 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h4 className="text-lg font-medium text-yellow-900">Almost There!</h4>
                <p className="text-yellow-800">
                  Please complete all required sections before submitting your listing. Check the sections marked as incomplete above.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Terms and Conditions */}
        <div className="bg-muted/50 rounded-lg p-4">
          <label className="flex items-start space-x-3">
            <input
              type="checkbox"
              required
              className="mt-1 rounded border-border text-primary focus:ring-2 focus:ring-primary"
            />
            <div className="text-sm text-muted-foreground">
              <p className="mb-2">
                By {isEditMode ? 'updating' : 'submitting'} this listing, I confirm that:
              </p>
              <ul className="space-y-1 ml-4 list-disc">
                <li>All information provided is accurate and up-to-date</li>
                <li>I have the legal right to list this property</li>
                <li>The property complies with local laws and regulations</li>
                <li>I agree to respond to student enquiries within 24 hours</li>
                <li>I understand that false information may result in listing removal</li>
              </ul>
            </div>
          </label>
        </div>
      </div>
    </div>
  );
};

export default ReviewAndSubmit;