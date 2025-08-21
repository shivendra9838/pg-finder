import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SimpleStudentDashboard = () => {
  const navigate = useNavigate();
  const [searchLocation, setSearchLocation] = useState('');

  const handleSearch = () => {
    if (searchLocation.trim()) {
      navigate(`/search?city=${encodeURIComponent(searchLocation.trim())}`);
    }
  };

  const popularLocations = [
    "Koramangala, Bangalore",
    "Powai, Mumbai", 
    "Connaught Place, Delhi",
    "Anna Nagar, Chennai"
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">PG Finder</h1>
            </div>
            <nav className="flex space-x-8">
              <a href="/" className="text-blue-600 hover:text-blue-500 px-3 py-2 rounded-md text-sm font-medium">
                Home
              </a>
              <button
                onClick={() => navigate('/search')}
                className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium"
              >
                Search
              </button>
              <button
                onClick={() => navigate('/pg-owner-dashboard')}
                className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium"
              >
                List Property
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Find Your Perfect PG
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Discover comfortable accommodations near your university. Search from thousands of verified PG listings.
            </p>
            
            {/* Search Section */}
            <div className="mt-10 max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Enter location, university, or area..."
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  />
                </div>
                <button
                  onClick={handleSearch}
                  className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Search PGs
                </button>
              </div>

              {/* Popular Locations */}
              <div className="mt-6">
                <p className="text-sm text-gray-500 mb-3">Popular locations:</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {popularLocations.map((location, index) => (
                    <button
                      key={index}
                      onClick={() => navigate(`/search?city=${encodeURIComponent(location)}`)}
                      className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors"
                    >
                      {location}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-20">
            <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">Smart Search</h3>
                <p className="mt-2 text-gray-600">
                  Find PGs with advanced filters for location, amenities, price, and more
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">Verified Properties</h3>
                <p className="mt-2 text-gray-600">
                  All properties are verified with photos and genuine reviews from students
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="h-6 w-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">Best Prices</h3>
                <p className="mt-2 text-gray-600">
                  Compare prices across properties and find the best deals in your budget
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-20 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Ready to find your perfect PG?
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Join thousands of students who found their ideal accommodation through PG Finder
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/search')}
                className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
              >
                Browse Properties
              </button>
              <button
                onClick={() => navigate('/property/add')}
                className="px-8 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
              >
                List Your Property
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">PG Finder</h3>
            <p className="mt-2 text-gray-500">
              Making PG hunting easier for students across India
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SimpleStudentDashboard;