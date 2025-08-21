import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BookingCalendar = ({ bookings = [], onDateSelect, onBookingClick }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0)?.getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1)?.getDay();
  };

  const formatMonth = (date) => {
    return date?.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  };

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate?.setMonth(currentDate?.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const getBookingsForDate = (day) => {
    const dateStr = `${currentDate?.getFullYear()}-${String(currentDate?.getMonth() + 1)?.padStart(2, '0')}-${String(day)?.padStart(2, '0')}`;
    return bookings?.filter(booking => booking?.date === dateStr);
  };

  const getDateStatus = (day) => {
    const dayBookings = getBookingsForDate(day);
    if (dayBookings?.length === 0) return 'available';
    if (dayBookings?.some(b => b?.status === 'confirmed')) return 'booked';
    if (dayBookings?.some(b => b?.status === 'pending')) return 'pending';
    return 'available';
  };

  const getStatusColor = (status) => {
    const colors = {
      available: 'hover:bg-muted',
      booked: 'bg-success/10 text-success border-success/20',
      pending: 'bg-warning/10 text-warning border-warning/20'
    };
    return colors?.[status] || colors?.available;
  };

  const handleDateClick = (day) => {
    const dateStr = `${currentDate?.getFullYear()}-${String(currentDate?.getMonth() + 1)?.padStart(2, '0')}-${String(day)?.padStart(2, '0')}`;
    setSelectedDate(dateStr);
    onDateSelect?.(dateStr);
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days?.push(<div key={`empty-${i}`} className="h-10"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const status = getDateStatus(day);
      const dayBookings = getBookingsForDate(day);
      const isToday = new Date()?.toDateString() === new Date(currentDate.getFullYear(), currentDate.getMonth(), day)?.toDateString();
      const dateStr = `${currentDate?.getFullYear()}-${String(currentDate?.getMonth() + 1)?.padStart(2, '0')}-${String(day)?.padStart(2, '0')}`;
      const isSelected = selectedDate === dateStr;

      days?.push(
        <button
          key={day}
          onClick={() => handleDateClick(day)}
          className={`
            relative h-10 w-full rounded-lg text-sm font-medium transition-all duration-200 border
            ${isSelected ? 'bg-primary text-primary-foreground border-primary' : ''}
            ${isToday && !isSelected ? 'border-primary text-primary' : 'border-transparent'}
            ${!isSelected && !isToday ? getStatusColor(status) : ''}
            ${!isSelected && !isToday ? 'text-foreground' : ''}
          `}
        >
          {day}
          {dayBookings?.length > 0 && (
            <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2">
              <div className={`w-1 h-1 rounded-full ${
                status === 'booked' ? 'bg-success' : 
                status === 'pending' ? 'bg-warning' : 'bg-muted-foreground'
              }`}></div>
            </div>
          )}
        </button>
      );
    }

    return days;
  };

  const selectedDateBookings = selectedDate ? getBookingsForDate(parseInt(selectedDate?.split('-')?.[2])) : [];

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Booking Calendar</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigateMonth(-1)}
          >
            <Icon name="ChevronLeft" size={16} />
          </Button>
          <span className="text-sm font-medium text-foreground min-w-[120px] text-center">
            {formatMonth(currentDate)}
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigateMonth(1)}
          >
            <Icon name="ChevronRight" size={16} />
          </Button>
        </div>
      </div>
      {/* Calendar Grid */}
      <div className="mb-4">
        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']?.map(day => (
            <div key={day} className="h-8 flex items-center justify-center text-xs font-medium text-muted-foreground">
              {day}
            </div>
          ))}
        </div>
        
        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-1">
          {renderCalendarDays()}
        </div>
      </div>
      {/* Legend */}
      <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground mb-4">
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 bg-success rounded-full"></div>
          <span>Booked</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 bg-warning rounded-full"></div>
          <span>Pending</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 bg-muted-foreground rounded-full"></div>
          <span>Available</span>
        </div>
      </div>
      {/* Selected Date Bookings */}
      {selectedDate && selectedDateBookings?.length > 0 && (
        <div className="border-t border-border pt-4">
          <h4 className="text-sm font-medium text-foreground mb-2">
            Bookings for {new Date(selectedDate)?.toLocaleDateString('en-IN')}
          </h4>
          <div className="space-y-2">
            {selectedDateBookings?.map((booking, index) => (
              <div
                key={index}
                onClick={() => onBookingClick?.(booking)}
                className="flex items-center justify-between p-2 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${
                    booking?.status === 'confirmed' ? 'bg-success' : 'bg-warning'
                  }`}></div>
                  <span className="text-sm text-foreground">{booking?.guestName}</span>
                </div>
                <span className="text-xs text-muted-foreground">{booking?.property}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingCalendar;