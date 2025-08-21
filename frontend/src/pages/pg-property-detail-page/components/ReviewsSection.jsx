import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ReviewsSection = ({ reviews = [], overallRating = 4.3 }) => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showAllReviews, setShowAllReviews] = useState(false);

  const defaultReviews = [
    {
      id: 1,
      userName: "Priya Sharma",
      userAvatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 5,
      date: "2025-01-15",
      review: `Excellent PG with all modern amenities. The location is perfect for Amity students. Staff is very helpful and the food quality is outstanding. Highly recommended for girls looking for safe accommodation.`,
      helpful: 12,
      images: [
        "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=300"
      ],
      verified: true,
      stayDuration: "8 months"
    },
    {
      id: 2,
      userName: "Ananya Gupta",
      userAvatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 4,
      date: "2025-01-10",
      review: `Good PG overall. Rooms are clean and spacious. WiFi speed could be better but manageable. The security is excellent and I feel very safe here. Food is homely and tasty.`,
      helpful: 8,
      images: [],
      verified: true,
      stayDuration: "6 months"
    },
    {
      id: 3,
      userName: "Sneha Patel",
      userAvatar: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 5,
      date: "2025-01-05",
      review: `Amazing experience! The PG owner is very understanding and helpful. All facilities as promised. The common areas are well-maintained and there's a great community feeling among residents.`,
      helpful: 15,
      images: [
        "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=300",
        "https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=300"
      ],
      verified: true,
      stayDuration: "1 year"
    },
    {
      id: 4,
      userName: "Kavya Reddy",
      userAvatar: "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 3,
      date: "2024-12-28",
      review: `Decent PG but has some issues. The AC in my room doesn't work properly and maintenance response is slow. Location is good though and the food is okay.`,
      helpful: 5,
      images: [],
      verified: true,
      stayDuration: "3 months"
    },
    {
      id: 5,
      userName: "Riya Singh",
      userAvatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 4,
      date: "2024-12-20",
      review: `Great PG for students. Very close to university and all necessary facilities are available. The study room is quiet and perfect for exam preparations. Would definitely recommend to fellow students.`,
      helpful: 10,
      images: [],
      verified: true,
      stayDuration: "5 months"
    }
  ];

  const reviewData = reviews?.length > 0 ? reviews : defaultReviews;

  const ratingBreakdown = {
    5: Math.round(reviewData?.filter(r => r?.rating === 5)?.length / reviewData?.length * 100),
    4: Math.round(reviewData?.filter(r => r?.rating === 4)?.length / reviewData?.length * 100),
    3: Math.round(reviewData?.filter(r => r?.rating === 3)?.length / reviewData?.length * 100),
    2: Math.round(reviewData?.filter(r => r?.rating === 2)?.length / reviewData?.length * 100),
    1: Math.round(reviewData?.filter(r => r?.rating === 1)?.length / reviewData?.length * 100)
  };

  const categoryRatings = {
    cleanliness: 4.5,
    location: 4.8,
    value: 4.2,
    safety: 4.7,
    facilities: 4.1,
    food: 4.4
  };

  const filterOptions = [
    { value: 'all', label: 'All Reviews', count: reviewData?.length },
    { value: '5', label: '5 Stars', count: reviewData?.filter(r => r?.rating === 5)?.length },
    { value: '4', label: '4 Stars', count: reviewData?.filter(r => r?.rating === 4)?.length },
    { value: '3', label: '3 Stars', count: reviewData?.filter(r => r?.rating === 3)?.length },
    { value: 'verified', label: 'Verified', count: reviewData?.filter(r => r?.verified)?.length }
  ];

  const filteredReviews = reviewData?.filter(review => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'verified') return review?.verified;
    return review?.rating === parseInt(selectedFilter);
  });

  const displayedReviews = showAllReviews ? filteredReviews : filteredReviews?.slice(0, 3);

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars?.push(
        <Icon 
          key={i} 
          name="Star" 
          size={16} 
          className={i <= rating ? "text-amber-400 fill-current" : "text-gray-300"} 
        />
      );
    }
    return stars;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-IN', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const ReviewCard = ({ review }) => (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-sm">
      {/* User Info */}
      <div className="flex items-start space-x-4 mb-4">
        <Image
          src={review?.userAvatar}
          alt={review?.userName}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center space-x-2">
              <h4 className="font-semibold text-foreground">{review?.userName}</h4>
              {review?.verified && (
                <div className="flex items-center space-x-1 bg-success/10 text-success px-2 py-0.5 rounded-full">
                  <Icon name="CheckCircle" size={12} />
                  <span className="text-xs font-medium">Verified</span>
                </div>
              )}
            </div>
            <span className="text-sm text-muted-foreground">
              {formatDate(review?.date)}
            </span>
          </div>
          <div className="flex items-center space-x-2 mb-1">
            <div className="flex items-center space-x-1">
              {renderStars(review?.rating)}
            </div>
            <span className="text-sm text-muted-foreground">
              • Stayed for {review?.stayDuration}
            </span>
          </div>
        </div>
      </div>

      {/* Review Content */}
      <p className="text-muted-foreground leading-relaxed mb-4">
        {review?.review}
      </p>

      {/* Review Images */}
      {review?.images && review?.images?.length > 0 && (
        <div className="flex space-x-2 mb-4 overflow-x-auto">
          {review?.images?.map((image, index) => (
            <Image
              key={index}
              src={image}
              alt={`Review image ${index + 1}`}
              className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
            />
          ))}
        </div>
      )}

      {/* Helpful Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <Button variant="ghost" size="sm" className="text-muted-foreground">
          <Icon name="ThumbsUp" size={16} className="mr-2" />
          Helpful ({review?.helpful})
        </Button>
        <Button variant="ghost" size="sm" className="text-muted-foreground">
          <Icon name="Flag" size={16} className="mr-2" />
          Report
        </Button>
      </div>
    </div>
  );

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-sm">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">
          Reviews & Ratings
        </h2>
        <Button variant="outline" iconName="Edit" iconPosition="left">
          Write Review
        </Button>
      </div>
      {/* Overall Rating */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Rating Summary */}
        <div className="text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start space-x-2 mb-2">
            <span className="text-4xl font-bold text-foreground font-mono">
              {overallRating}
            </span>
            <div className="flex items-center space-x-1">
              {renderStars(Math.round(overallRating))}
            </div>
          </div>
          <p className="text-muted-foreground mb-4">
            Based on {reviewData?.length} reviews
          </p>
          
          {/* Rating Breakdown */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1]?.map((rating) => (
              <div key={rating} className="flex items-center space-x-3">
                <span className="text-sm text-muted-foreground w-8">
                  {rating}★
                </span>
                <div className="flex-1 bg-muted rounded-full h-2">
                  <div 
                    className="bg-amber-400 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${ratingBreakdown?.[rating]}%` }}
                  />
                </div>
                <span className="text-sm text-muted-foreground w-10">
                  {ratingBreakdown?.[rating]}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Ratings */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Rating Breakdown
          </h3>
          {Object.entries(categoryRatings)?.map(([category, rating]) => (
            <div key={category} className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground capitalize">
                {category}
              </span>
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  {renderStars(Math.round(rating))}
                </div>
                <span className="text-sm font-medium text-foreground font-mono">
                  {rating}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Filter Options */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filterOptions?.map((option) => (
          <Button
            key={option?.value}
            variant={selectedFilter === option?.value ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedFilter(option?.value)}
          >
            {option?.label} ({option?.count})
          </Button>
        ))}
      </div>
      {/* Reviews List */}
      <div className="space-y-6">
        {displayedReviews?.map((review) => (
          <ReviewCard key={review?.id} review={review} />
        ))}
      </div>
      {/* Show More Button */}
      {filteredReviews?.length > 3 && (
        <div className="text-center mt-6">
          <Button
            variant="outline"
            onClick={() => setShowAllReviews(!showAllReviews)}
            iconName={showAllReviews ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            {showAllReviews 
              ? 'Show Less Reviews' 
              : `Show All ${filteredReviews?.length} Reviews`
            }
          </Button>
        </div>
      )}
    </div>
  );
};

export default ReviewsSection;