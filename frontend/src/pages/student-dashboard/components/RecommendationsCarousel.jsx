import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import PGCard from './PGCard';

const RecommendationsCarousel = ({ pgs, user, onFavorite, onEnquiry, title = "Recommended for You" }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = {
    mobile: 1,
    tablet: 2,
    desktop: 3
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + itemsPerView?.desktop >= pgs?.length ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? Math.max(0, pgs?.length - itemsPerView?.desktop) : prev - 1
    );
  };

  if (!pgs || pgs?.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-foreground">{title}</h2>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className="w-8 h-8"
          >
            <Icon name="ChevronLeft" size={16} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={nextSlide}
            disabled={currentIndex + itemsPerView?.desktop >= pgs?.length}
            className="w-8 h-8"
          >
            <Icon name="ChevronRight" size={16} />
          </Button>
        </div>
      </div>
      <div className="relative overflow-hidden">
        <div 
          className="flex transition-transform duration-300 ease-in-out"
          style={{ 
            transform: `translateX(-${currentIndex * (100 / itemsPerView?.desktop)}%)`,
            width: `${(pgs?.length / itemsPerView?.desktop) * 100}%`
          }}
        >
          {pgs?.map((pg) => (
            <div 
              key={pg?.id} 
              className="flex-shrink-0 px-2"
              style={{ width: `${100 / pgs?.length}%` }}
            >
              <PGCard
                pg={pg}
                user={user}
                onFavorite={onFavorite}
                onEnquiry={onEnquiry}
                className="h-full"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-center mt-4 space-x-2">
        {Array.from({ length: Math.ceil(pgs?.length / itemsPerView?.desktop) })?.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-colors duration-200 ${
              Math.floor(currentIndex / itemsPerView?.desktop) === index
                ? 'bg-primary' :'bg-muted-foreground/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default RecommendationsCarousel;