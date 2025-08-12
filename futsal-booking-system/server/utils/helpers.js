import jwt from 'jsonwebtoken';

export const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN
  });
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const formatTime = (time) => {
  return new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
};

export const calculateDuration = (startTime, endTime) => {
  const start = new Date(`2000-01-01T${startTime}`);
  const end = new Date(`2000-01-01T${endTime}`);
  return (end - start) / (1000 * 60 * 60); // Return hours
};

export const isTimeSlotAvailable = (existingBookings, newStartTime, newEndTime) => {
  for (const booking of existingBookings) {
    const existingStart = booking.start_time;
    const existingEnd = booking.end_time;
    
    // Check for time overlap
    if (
      (newStartTime >= existingStart && newStartTime < existingEnd) ||
      (newEndTime > existingStart && newEndTime <= existingEnd) ||
      (newStartTime <= existingStart && newEndTime >= existingEnd)
    ) {
      return false;
    }
  }
  return true;
};

export const validateTimeRange = (startTime, endTime) => {
  const start = new Date(`2000-01-01T${startTime}`);
  const end = new Date(`2000-01-01T${endTime}`);
  
  // Check if end time is after start time
  if (end <= start) {
    return { isValid: false, message: 'End time must be after start time' };
  }
  
  // Check if booking is within operating hours (6 AM to 11 PM)
  const startHour = start.getHours();
  const endHour = end.getHours();
  
  if (startHour < 6 || endHour > 23 || (endHour === 23 && end.getMinutes() > 0)) {
    return { isValid: false, message: 'Booking hours are 6:00 AM to 11:00 PM' };
  }
  
  // Check minimum booking duration (1 hour)
  const duration = (end - start) / (1000 * 60 * 60);
  if (duration < 1) {
    return { isValid: false, message: 'Minimum booking duration is 1 hour' };
  }
  
  // Check maximum booking duration (4 hours)
  if (duration > 4) {
    return { isValid: false, message: 'Maximum booking duration is 4 hours' };
  }
  
  return { isValid: true };
};
