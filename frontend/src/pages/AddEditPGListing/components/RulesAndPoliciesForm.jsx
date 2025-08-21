import React from 'react';

const RulesAndPoliciesForm = ({ formData, onChange }) => {
  const handleChange = (field, value) => {
    onChange({ [field]: value });
  };

  const timeOptions = [
    '6:00 AM', '7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM',
    '8:00 PM', '9:00 PM', '10:00 PM', '11:00 PM', '12:00 AM'
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold text-foreground mb-6">Rules & Policies</h2>
      
      <div className="space-y-8">
        {/* House Rules */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            House Rules
          </label>
          <textarea
            value={formData.house_rules}
            onChange={(e) => handleChange('house_rules', e.target.value)}
            placeholder="Enter your house rules (e.g., Quiet hours after 10 PM, No parties, Keep common areas clean, etc.)"
            rows={5}
            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Clear rules help set expectations and ensure a peaceful living environment
          </p>
        </div>

        {/* Guest Policy */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Guest Policy
          </label>
          <textarea
            value={formData.guest_policy}
            onChange={(e) => handleChange('guest_policy', e.target.value)}
            placeholder="Describe your guest policy (e.g., Guests allowed until 9 PM, Prior approval required, No overnight guests, etc.)"
            rows={3}
            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Policies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Smoking Policy */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Smoking Policy
            </label>
            <select
              value={formData.smoking_policy}
              onChange={(e) => handleChange('smoking_policy', e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="not_allowed">Not Allowed</option>
              <option value="allowed_in_designated_areas">Allowed in Designated Areas</option>
              <option value="allowed_everywhere">Allowed Everywhere</option>
            </select>
          </div>

          {/* Alcohol Policy */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Alcohol Policy
            </label>
            <select
              value={formData.alcohol_policy}
              onChange={(e) => handleChange('alcohol_policy', e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="not_allowed">Not Allowed</option>
              <option value="allowed_in_rooms">Allowed in Rooms</option>
              <option value="allowed_everywhere">Allowed Everywhere</option>
            </select>
          </div>
        </div>

        {/* Check-in/Check-out Times */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Check-in Time
            </label>
            <select
              value={formData.check_in_time}
              onChange={(e) => handleChange('check_in_time', e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Select time</option>
              {timeOptions.map(time => (
                <option key={time} value={time}>{time}</option>
              ))}
            </select>
            <p className="text-xs text-muted-foreground mt-1">
              When can residents enter the building?
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Check-out Time (Curfew)
            </label>
            <select
              value={formData.check_out_time}
              onChange={(e) => handleChange('check_out_time', e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">No curfew</option>
              {timeOptions.map(time => (
                <option key={time} value={time}>{time}</option>
              ))}
            </select>
            <p className="text-xs text-muted-foreground mt-1">
              Latest time residents can return
            </p>
          </div>
        </div>

        {/* Cancellation Policy */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Cancellation Policy
          </label>
          <div className="space-y-3">
            <label className="flex items-start space-x-3">
              <input
                type="radio"
                value="flexible"
                checked={formData.cancellation_policy === 'flexible'}
                onChange={(e) => handleChange('cancellation_policy', e.target.value)}
                className="mt-1"
              />
              <div>
                <div className="font-medium text-foreground">Flexible</div>
                <div className="text-sm text-muted-foreground">
                  Full refund if cancelled 7+ days before move-in date
                </div>
              </div>
            </label>
            
            <label className="flex items-start space-x-3">
              <input
                type="radio"
                value="moderate"
                checked={formData.cancellation_policy === 'moderate'}
                onChange={(e) => handleChange('cancellation_policy', e.target.value)}
                className="mt-1"
              />
              <div>
                <div className="font-medium text-foreground">Moderate</div>
                <div className="text-sm text-muted-foreground">
                  50% refund if cancelled 14+ days before move-in date
                </div>
              </div>
            </label>
            
            <label className="flex items-start space-x-3">
              <input
                type="radio"
                value="strict"
                checked={formData.cancellation_policy === 'strict'}
                onChange={(e) => handleChange('cancellation_policy', e.target.value)}
                className="mt-1"
              />
              <div>
                <div className="font-medium text-foreground">Strict</div>
                <div className="text-sm text-muted-foreground">
                  No refund after booking confirmation
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* Common Rules Examples */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-foreground mb-3">Common House Rules Examples</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div>
              <h5 className="font-medium text-foreground mb-2">Cleanliness & Hygiene</h5>
              <ul className="space-y-1">
                <li>• Keep common areas clean</li>
                <li>• Clean dishes after use</li>
                <li>• Take turns for cleaning duties</li>
                <li>• Use designated laundry times</li>
              </ul>
            </div>
            <div>
              <h5 className="font-medium text-foreground mb-2">Noise & Behavior</h5>
              <ul className="space-y-1">
                <li>• Quiet hours from 10 PM to 7 AM</li>
                <li>• No loud music or parties</li>
                <li>• Be respectful to neighbors</li>
                <li>• Use headphones for entertainment</li>
              </ul>
            </div>
            <div>
              <h5 className="font-medium text-foreground mb-2">Safety & Security</h5>
              <ul className="space-y-1">
                <li>• Lock doors and windows</li>
                <li>• Don't share access codes</li>
                <li>• Report maintenance issues</li>
                <li>• No unauthorized key duplication</li>
              </ul>
            </div>
            <div>
              <h5 className="font-medium text-foreground mb-2">Kitchen & Common Areas</h5>
              <ul className="space-y-1">
                <li>• Label personal food items</li>
                <li>• Don't use others' belongings</li>
                <li>• Clean appliances after use</li>
                <li>• Report broken items immediately</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Policy Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h4 className="text-sm font-medium text-blue-900 mb-1">Policy Tips</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Clear policies reduce conflicts between residents</li>
                <li>• Be reasonable - overly strict rules can deter good tenants</li>
                <li>• Consider local laws and cultural norms</li>
                <li>• Review and update policies based on experience</li>
                <li>• Communicate policies clearly during property visits</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RulesAndPoliciesForm;