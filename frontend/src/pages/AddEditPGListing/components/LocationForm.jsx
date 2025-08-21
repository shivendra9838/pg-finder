import React from 'react';

const LocationForm = ({ formData, onChange }) => {
  const handleChange = (field, value) => {
    onChange({ [field]: value });
  };

  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Puducherry', 'Chandigarh',
    'Andaman and Nicobar Islands', 'Dadra and Nagar Haveli and Daman and Diu',
    'Lakshadweep'
  ];

  const majorUniversities = [
    'Delhi University', 'Jawaharlal Nehru University', 'Indian Institute of Technology Delhi',
    'Indian Institute of Technology Bombay', 'Indian Institute of Technology Kanpur',
    'Indian Institute of Science', 'University of Mumbai', 'University of Calcutta',
    'Anna University', 'Osmania University', 'Pune University', 'Jadavpur University',
    'Banaras Hindu University', 'Aligarh Muslim University', 'Jamia Millia Islamia',
    'Indian Institute of Technology Madras', 'Indian Institute of Technology Kharagpur',
    'Indian Institute of Technology Roorkee', 'Indian Institute of Technology Guwahati',
    'National Institute of Technology Trichy', 'Birla Institute of Technology and Science',
    'Vellore Institute of Technology', 'SRM Institute of Science and Technology',
    'Manipal Academy of Higher Education', 'Amrita Vishwa Vidyapeetham'
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold text-foreground mb-6">Location Details</h2>
      
      <div className="space-y-6">
        {/* Complete Address */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Complete Address *
          </label>
          <textarea
            value={formData.address}
            onChange={(e) => handleChange('address', e.target.value)}
            placeholder="Enter full address including building name, street, locality..."
            rows={3}
            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
          <p className="text-xs text-muted-foreground mt-1">
            Include landmark references to help students find your property easily
          </p>
        </div>

        {/* City, State, Pincode */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              City *
            </label>
            <input
              type="text"
              value={formData.city}
              onChange={(e) => handleChange('city', e.target.value)}
              placeholder="e.g., Mumbai"
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              State *
            </label>
            <select
              value={formData.state}
              onChange={(e) => handleChange('state', e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              required
            >
              <option value="">Select State</option>
              {indianStates.map(state => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Pincode *
            </label>
            <input
              type="text"
              value={formData.pincode}
              onChange={(e) => handleChange('pincode', e.target.value)}
              placeholder="e.g., 400001"
              pattern="[0-9]{6}"
              maxLength="6"
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
        </div>

        {/* Nearby University */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Nearby University/College
          </label>
          <div className="space-y-2">
            <input
              type="text"
              value={formData.nearby_university}
              onChange={(e) => handleChange('nearby_university', e.target.value)}
              placeholder="Enter university name or select from suggestions"
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              list="universities"
            />
            <datalist id="universities">
              {majorUniversities.map(university => (
                <option key={university} value={university} />
              ))}
            </datalist>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            This helps students find PGs near their institution
          </p>
        </div>

        {/* Distance from University */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Distance from University/College
          </label>
          <select
            value={formData.distance_from_university}
            onChange={(e) => handleChange('distance_from_university', e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={!formData.nearby_university}
          >
            <option value="">Select distance</option>
            <option value="Walking distance (0-0.5 km)">Walking distance (0-0.5 km)</option>
            <option value="0.5-1 km">0.5-1 km</option>
            <option value="1-2 km">1-2 km</option>
            <option value="2-3 km">2-3 km</option>
            <option value="3-5 km">3-5 km</option>
            <option value="5-10 km">5-10 km</option>
            <option value="More than 10 km">More than 10 km</option>
          </select>
          {!formData.nearby_university && (
            <p className="text-xs text-muted-foreground mt-1">
              Please select a nearby university first
            </p>
          )}
        </div>

        {/* Location Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h4 className="text-sm font-medium text-blue-900 mb-1">Location Tips</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Properties near universities/colleges get more enquiries</li>
                <li>• Mention nearby metro stations, bus stops, or major landmarks</li>
                <li>• Accurate location details help students make informed decisions</li>
                <li>• Consider proximity to markets, hospitals, and other amenities</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Map Integration Placeholder */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h4 className="text-sm font-medium text-foreground mb-3">Location Preview</h4>
          <div className="bg-gray-100 h-48 rounded-lg flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <p className="text-sm">Map integration will show property location here</p>
              <p className="text-xs text-muted-foreground mt-1">
                {formData.address ? `${formData.address}, ${formData.city}` : 'Enter address to see location preview'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationForm;