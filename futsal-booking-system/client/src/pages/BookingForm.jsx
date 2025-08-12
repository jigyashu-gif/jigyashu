import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { groundsAPI, bookingsAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { format, addDays, parseISO } from 'date-fns';
import toast from 'react-hot-toast';

const BookingForm = () => {
  const { groundId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [ground, setGround] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [duration, setDuration] = useState(1);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchGround();
  }, [groundId, isAuthenticated, navigate]);

  useEffect(() => {
    if (selectedDate) {
      fetchAvailableSlots();
    }
  }, [selectedDate]);

  const fetchGround = async () => {
    try {
      const response = await groundsAPI.getById(groundId);
      setGround(response.data.data.ground);
      
      // Set default date to today
      const today = format(new Date(), 'yyyy-MM-dd');
      setSelectedDate(today);
    } catch (error) {
      toast.error('Failed to load court information');
      navigate('/grounds');
    } finally {
      setLoading(false);
    }
  };

  const fetchAvailableSlots = async () => {
    try {
      const response = await bookingsAPI.getAvailableSlots({
        ground_id: groundId,
        date: selectedDate
      });
      setAvailableSlots(response.data.data.slots);
      setSelectedSlot(null);
    } catch (error) {
      toast.error('Failed to load available slots');
      setAvailableSlots([]);
    }
  };

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
  };

  const calculateEndTime = (startTime, hours) => {
    const [hour, minute] = startTime.split(':');
    const endHour = parseInt(hour) + hours;
    return `${endHour.toString().padStart(2, '0')}:${minute}:00`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedSlot) {
      toast.error('Please select a time slot');
      return;
    }

    setSubmitting(true);

    try {
      const endTime = calculateEndTime(selectedSlot.startTime, duration);
      
      const bookingData = {
        ground_id: parseInt(groundId),
        booking_date: selectedDate,
        start_time: selectedSlot.startTime,
        end_time: endTime,
        notes: notes.trim()
      };

      await bookingsAPI.create(bookingData);
      toast.success('Booking created successfully!');
      navigate('/my-bookings');
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create booking';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const formatTime = (timeString) => {
    const [hour, minute] = timeString.split(':');
    const hourNum = parseInt(hour);
    const ampm = hourNum >= 12 ? 'PM' : 'AM';
    const displayHour = hourNum > 12 ? hourNum - 12 : hourNum === 0 ? 12 : hourNum;
    return `${displayHour}:${minute} ${ampm}`;
  };

  const isSlotAvailable = (slot, requestedDuration) => {
    if (!slot.isAvailable) return false;
    
    const startHour = parseInt(slot.startTime.split(':')[0]);
    const endHour = startHour + requestedDuration;
    
    // Check if booking would extend beyond operating hours (11 PM)
    if (endHour > 23) return false;
    
    // Check if subsequent slots are available for the duration
    for (let i = 1; i < requestedDuration; i++) {
      const nextSlotHour = startHour + i;
      const nextSlotTime = `${nextSlotHour.toString().padStart(2, '0')}:00:00`;
      const nextSlot = availableSlots.find(s => s.startTime === nextSlotTime);
      if (!nextSlot || !nextSlot.isAvailable) {
        return false;
      }
    }
    
    return true;
  };

  const getTotalCost = () => {
    if (selectedSlot && ground) {
      return (parseFloat(ground.hourly_rate) * duration).toFixed(2);
    }
    return '0.00';
  };

  const getMinDate = () => {
    return format(new Date(), 'yyyy-MM-dd');
  };

  const getMaxDate = () => {
    return format(addDays(new Date(), 30), 'yyyy-MM-dd');
  };

  if (loading) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner"></div>
          <p className="mt-3">Loading booking form...</p>
        </div>
      </div>
    );
  }

  if (!ground) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">
          Court not found or unavailable.
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-12 col-lg-8">
          <div className="card">
            <div className="card-header">
              <h2 className="mb-0">Book {ground.name}</h2>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                {/* Ground Information */}
                <div className="row mb-4">
                  <div className="col-12">
                    <div className="alert alert-info">
                      <h5 className="alert-heading">{ground.name}</h5>
                      <p className="mb-2">
                        <strong>📍 Location:</strong> {ground.location}
                      </p>
                      <p className="mb-2">
                        <strong>💰 Rate:</strong> ${ground.hourly_rate}/hour
                      </p>
                      {ground.description && (
                        <p className="mb-0">{ground.description}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Date Selection */}
                <div className="row mb-4">
                  <div className="col-12 col-md-6">
                    <div className="form-group">
                      <label htmlFor="date" className="form-label">
                        Select Date
                      </label>
                      <input
                        type="date"
                        id="date"
                        className="form-control"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        min={getMinDate()}
                        max={getMaxDate()}
                        required
                      />
                      <div className="form-text">
                        You can book up to 30 days in advance
                      </div>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="form-group">
                      <label htmlFor="duration" className="form-label">
                        Duration (Hours)
                      </label>
                      <select
                        id="duration"
                        className="form-control form-select"
                        value={duration}
                        onChange={(e) => setDuration(parseInt(e.target.value))}
                        required
                      >
                        <option value={1}>1 Hour</option>
                        <option value={2}>2 Hours</option>
                        <option value={3}>3 Hours</option>
                        <option value={4}>4 Hours</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Available Slots */}
                <div className="row mb-4">
                  <div className="col-12">
                    <label className="form-label">Select Time Slot</label>
                    {availableSlots.length === 0 ? (
                      <div className="alert alert-warning">
                        No available slots for the selected date.
                      </div>
                    ) : (
                      <div className="row">
                        {availableSlots.map((slot) => {
                          const slotAvailable = isSlotAvailable(slot, duration);
                          const isSelected = selectedSlot?.startTime === slot.startTime;
                          
                          return (
                            <div key={slot.startTime} className="col-6 col-md-4 col-lg-3 mb-2">
                              <button
                                type="button"
                                className={`btn btn-sm w-100 ${
                                  isSelected
                                    ? 'btn-primary'
                                    : slotAvailable
                                    ? 'btn-outline-primary'
                                    : 'btn-outline-secondary'
                                }`}
                                onClick={() => slotAvailable && handleSlotSelect(slot)}
                                disabled={!slotAvailable}
                              >
                                {formatTime(slot.startTime)}
                                {!slot.isAvailable && (
                                  <small className="d-block">Booked</small>
                                )}
                                {slot.isAvailable && !slotAvailable && duration > 1 && (
                                  <small className="d-block">Not Available</small>
                                )}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Notes */}
                <div className="row mb-4">
                  <div className="col-12">
                    <div className="form-group">
                      <label htmlFor="notes" className="form-label">
                        Notes (Optional)
                      </label>
                      <textarea
                        id="notes"
                        className="form-control"
                        rows="3"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Any special requirements or notes..."
                        maxLength="500"
                      />
                      <div className="form-text">
                        {notes.length}/500 characters
                      </div>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="row">
                  <div className="col-12">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg"
                      disabled={!selectedSlot || submitting}
                    >
                      {submitting ? (
                        <>
                          <span className="spinner"></span>
                          Processing...
                        </>
                      ) : (
                        `Book for $${getTotalCost()}`
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Booking Summary */}
        <div className="col-12 col-lg-4">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Booking Summary</h5>
            </div>
            <div className="card-body">
              <p><strong>Court:</strong> {ground.name}</p>
              <p><strong>Date:</strong> {selectedDate ? format(parseISO(selectedDate), 'MMMM dd, yyyy') : 'Not selected'}</p>
              <p><strong>Time:</strong> {selectedSlot ? formatTime(selectedSlot.startTime) : 'Not selected'}</p>
              <p><strong>Duration:</strong> {duration} hour{duration !== 1 ? 's' : ''}</p>
              {selectedSlot && (
                <p><strong>End Time:</strong> {formatTime(calculateEndTime(selectedSlot.startTime, duration))}</p>
              )}
              <hr />
              <p className="h5">
                <strong>Total: ${getTotalCost()}</strong>
              </p>
              
              <div className="mt-4">
                <h6>Booking Policies:</h6>
                <ul className="small text-muted">
                  <li>Cancellation allowed up to 2 hours before booking</li>
                  <li>Full refund for cancellations within policy</li>
                  <li>Please arrive 10 minutes early</li>
                  <li>Appropriate footwear required</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingForm;
