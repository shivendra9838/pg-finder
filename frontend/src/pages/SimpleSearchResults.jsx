import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const SimpleSearchResults = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({
    city: searchParams.get('city') || '',
    minRent: '',
    maxRent: '',
    propertyType: ''
  });

  // Mock property data for demonstration
  const mockProperties = [
    {
      id: 1,
      name: "Green Valley Boys PG",
      address: "Koramangala 5th Block, Bangalore",
      city: "Bangalore",
      rent: 12000,
      propertyType: "Boys PG",
      amenities: ["WiFi", "AC", "Laundry", "Kitchen"],
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=300&h=200&fit=crop",
      rating: 4.2,
      reviews: 25,
      available: true
    },
    {
      id: 2,
      name: "Sunrise Girls Hostel",
      address: "Powai, Mumbai",
      city: "Mumbai", 
      rent: 15000,
      propertyType: "Girls PG",
      amenities: ["WiFi", "Security", "Meals", "Gym"],
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=300&h=200&fit=crop",
      rating: 4.5,
      reviews: 42,
      available: true
    },
    {
      id: 3,
      name: "Tech Hub Co-Living",
      address: "Connaught Place, Delhi",
      city: "Delhi",
      rent: 18000,
      propertyType: "Co-Living",
      amenities: ["WiFi", "AC", "Housekeeping", "Workspace"],
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=300&h=200&fit=crop",
      rating: 4.0,
      reviews: 18,
      available: true
    }
  ];

  useEffect(() => {
    // Simulate API call
    setIsLoading(true);
    setTimeout(() => {
      let filteredProperties = mockProperties;
      
      if (filters.city) {
        filteredProperties = filteredProperties.filter(prop => 
          prop.city.toLowerCase().includes(filters.city.toLowerCase()) ||
          prop.address.toLowerCase().includes(filters.city.toLowerCase())
        );
      }
      
      if (filters.minRent) {
        filteredProperties = filteredProperties.filter(prop => prop.rent >= parseInt(filters.minRent));
      }
      
      if (filters.maxRent) {
        filteredProperties = filteredProperties.filter(prop => prop.rent <= parseInt(filters.maxRent));
      }
      
      if (filters.propertyType) {
        filteredProperties = filteredProperties.filter(prop => prop.propertyType === filters.propertyType);
      }
      
      setProperties(filteredProperties);
      setIsLoading(false);
    }, 1000);
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const PropertyCard = ({ property }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <img 
        src={property.image}
        alt={property.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900">{property.name}</h3>
          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
            {property.propertyType}
          </span>
        </div>
        
        <p className="text-gray-600 text-sm mb-2">📍 {property.address}</p>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <span className="text-yellow-400">★</span>
            <span className="text-sm text-gray-600 ml-1">{property.rating} ({property.reviews} reviews)</span>
          </div>
          <div className="text-right">
            <span className="text-xl font-bold text-gray-900">₹{property.rent.toLocaleString()}</span>
            <span className="text-sm text-gray-500">/month</span>
          </div>
        </div>
        
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {property.amenities.slice(0, 3).map((amenity, index) => (
              <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                {amenity}
              </span>
            ))}
            {property.amenities.length > 3 && (
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                +{property.amenities.length - 3} more
              </span>
            )}
          </div>
        </div>
        
        <div className="flex gap-2">
          <button className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 text-sm font-medium">
            View Details
          </button>
          <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium">
            Contact Owner
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button onClick={() => navigate('/')} className="text-xl font-bold text-gray-900">
              PG Finder
            </button>
            <nav className="flex space-x-8">
              <button
                onClick={() => navigate('/')}
                className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium"
              >
                Home
              </button>
              <a href="/search" className="text-blue-600 hover:text-blue-500 px-3 py-2 rounded-md text-sm font-medium">
                Search
              </a>
              <button
                onClick={() => navigate('/property/add')}
                className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium"
              >
                List Property
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              PG Search Results
              {filters.city && ` in ${filters.city}`}
            </h1>
            <p className="text-gray-600">{properties.length} properties found</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow p-6 mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Filters</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City/Location
                    </label>
                    <input
                      type="text"
                      value={filters.city}
                      onChange={(e) => handleFilterChange('city', e.target.value)}
                      placeholder="Enter city name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Property Type
                    </label>
                    <select
                      value={filters.propertyType}
                      onChange={(e) => handleFilterChange('propertyType', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">All Types</option>
                      <option value="Boys PG">Boys PG</option>
                      <option value="Girls PG">Girls PG</option>
                      <option value="Co-Living">Co-Living</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Monthly Rent Range
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        placeholder="Min"
                        value={filters.minRent}
                        onChange={(e) => handleFilterChange('minRent', e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <input
                        type="number"
                        placeholder="Max"
                        value={filters.maxRent}
                        onChange={(e) => handleFilterChange('maxRent', e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => setFilters({ city: '', minRent: '', maxRent: '', propertyType: '' })}
                    className="w-full px-4 py-2 text-sm text-blue-600 hover:text-blue-500"
                  >
                    Clear All Filters
                  </button>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="lg:col-span-3">
              {isLoading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                  <p className="mt-4 text-gray-600">Searching properties...</p>
                </div>
              ) : properties.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {properties.map(property => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <h3 className="mt-4 text-lg font-medium text-gray-900">No properties found</h3>
                  <p className="mt-2 text-gray-500">
                    Try adjusting your filters or search in a different location.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SimpleSearchResults;