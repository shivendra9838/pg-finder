import React from 'react';

const BasicDetailsForm = ({ formData, onChange }) => {
  const handleChange = (field, value) => {
    onChange({ [field]: value });
  };

  const propertyTypes = [
    { value: 'boys', label: 'Boys PG' },
    { value: 'girls', label: 'Girls PG' },
    { value: 'co_living', label: 'Co-Living Space' },
    { value: 'shared_apartment', label: 'Shared Apartment' }
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold text-foreground mb-6">Basic Property Details</h2>
      
      <div className="space-y-6">
        {/* Property Name */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Property Name *
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="e.g., Green Valley Boys PG"
            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
          <p className="text-xs text-muted-foreground mt-1">
            Choose a descriptive name that helps students identify your property
          </p>
        </div>

        {/* Property Type */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Property Type *
          </label>
          <select
            value={formData.property_type}
            onChange={(e) => handleChange('property_type', e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            required
          >
            {propertyTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Property Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Describe your property, its features, and what makes it special..."
            rows={4}
            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <p className="text-xs text-muted-foreground mt-1">
            A good description helps attract the right tenants
          </p>
        </div>

        {/* Beds Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Total Beds *
            </label>
            <input
              type="number"
              value={formData.total_beds}
              onChange={(e) => handleChange('total_beds', parseInt(e.target.value) || 1)}
              min="1"
              max="50"
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Available Beds *
            </label>
            <input
              type="number"
              value={formData.available_beds}
              onChange={(e) => handleChange('available_beds', parseInt(e.target.value) || 1)}
              min="0"
              max={formData.total_beds}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <p className="text-xs text-muted-foreground mt-1">
              Cannot exceed total beds ({formData.total_beds})
            </p>
          </div>
        </div>

        {/* Pricing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Monthly Rent (₹) *
            </label>
            <input
              type="number"
              value={formData.rent_per_month}
              onChange={(e) => handleChange('rent_per_month', parseInt(e.target.value) || 0)}
              min="0"
              step="100"
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Security Deposit (₹)
            </label>
            <input
              type="number"
              value={formData.security_deposit}
              onChange={(e) => handleChange('security_deposit', parseInt(e.target.value) || 0)}
              min="0"
              step="100"
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Typically 1-2 months rent
            </p>
          </div>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Contact Phone
            </label>
            <input
              type="tel"
              value={formData.contact_phone}
              onChange={(e) => handleChange('contact_phone', e.target.value)}
              placeholder="+91 9999999999"
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Contact Email
            </label>
            <input
              type="email"
              value={formData.contact_email}
              onChange={(e) => handleChange('contact_email', e.target.value)}
              placeholder="your-email@example.com"
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Property Status */}
        <div>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.is_active}
              onChange={(e) => handleChange('is_active', e.target.checked)}
              className="rounded border-border text-primary focus:ring-2 focus:ring-primary"
            />
            <span className="text-sm font-medium text-foreground">
              List this property as active and available for booking
            </span>
          </label>
          <p className="text-xs text-muted-foreground mt-1 ml-6">
            Unchecked properties won't appear in search results
          </p>
        </div>
      </div>
    </div>
  );
};

export default BasicDetailsForm;