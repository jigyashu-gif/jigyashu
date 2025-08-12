import { useState, useEffect } from 'react';
import { bookingsAPI } from '../services/api';
import { format, parseISO } from 'date-fns';
import toast from 'react-hot-toast';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [cancellingBooking, setCancellingBooking] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, [filter]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const params = {};
      
      if (filter === 'upcoming') {
        params.upcoming = true;
      } else if (filter !== 'all') {
        params.status = filter;
      }

      const response = await bookingsAPI.getUserBookings(params);
      setBookings(response.data.data.bookings);
    } catch (error) {
      toast.error('Failed to fetch bookings');
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      setCancellingBooking(bookingId);
      await bookingsAPI.cancel(bookingId);
      toast.success('Booking cancelled successfully');
      fetchBookings(); // Refresh the list
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to cancel booking';
      toast.error(message);
    } finally {
      setCancellingBooking(null);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      confirmed: { class: 'badge-success', text: 'Confirmed' },
      pending: { class: 'badge-warning', text: 'Pending' },
      cancelled: { class: 'badge-danger', text: 'Cancelled' },
      completed: { class: 'badge-info', text: 'Completed' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    return <span className={`badge ${config.class}`}>{config.text}</span>;
  };

  const formatDateTime = (date, time) => {
    try {
      const dateStr = format(parseISO(date), 'MMMM dd, yyyy');
      const [hour, minute] = time.split(':');
      const hourNum = parseInt(hour);
      const ampm = hourNum >= 12 ? 'PM' : 'AM';
      const displayHour = hourNum > 12 ? hourNum - 12 : hourNum === 0 ? 12 : hourNum;
      const timeStr = `${displayHour}:${minute} ${ampm}`;
      return { date: dateStr, time: timeStr };
    } catch (error) {
      return { date: 'Invalid date', time: '' };
    }
  };

  const calculateDuration = (startTime, endTime) => {
    try {
      const start = new Date(`2000-01-01T${startTime}`);
      const end = new Date(`2000-01-01T${endTime}`);
      return Math.ceil((end - start) / (1000 * 60 * 60));
    } catch (error) {
      return 1;
    }
  };

  const canCancelBooking = (booking) => {
    if (booking.status !== 'confirmed' && booking.status !== 'pending') {
      return false;
    }
    
    // Check if booking is at least 2 hours in the future
    const bookingDateTime = new Date(`${booking.booking_date}T${booking.start_time}`);
    const now = new Date();
    const timeDiff = bookingDateTime.getTime() - now.getTime();
    const hoursDiff = timeDiff / (1000 * 60 * 60);
    
    return hoursDiff >= 2;
  };

  if (loading) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner"></div>
          <p className="mt-3">Loading your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="mb-4">My Bookings</h1>
          
          {/* Filter buttons */}
          <div className="btn-group mb-4" role="group">
            <button
              type="button"
              className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setFilter('all')}
            >
              All Bookings
            </button>
            <button
              type="button"
              className={`btn ${filter === 'upcoming' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setFilter('upcoming')}
            >
              Upcoming
            </button>
            <button
              type="button"
              className={`btn ${filter === 'confirmed' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setFilter('confirmed')}
            >
              Confirmed
            </button>
            <button
              type="button"
              className={`btn ${filter === 'completed' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
            <button
              type="button"
              className={`btn ${filter === 'cancelled' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setFilter('cancelled')}
            >
              Cancelled
            </button>
          </div>
        </div>
      </div>

      {/* Bookings List */}
      {bookings.length === 0 ? (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-body text-center py-5">
                <div className="display-4 text-muted mb-3">📅</div>
                <h4 className="text-muted">No bookings found</h4>
                <p className="text-muted mb-4">
                  {filter === 'all' 
                    ? "You haven't made any bookings yet." 
                    : `No ${filter} bookings found.`
                  }
                </p>
                <a href="/grounds" className="btn btn-primary">
                  Book Your First Court
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="row">
          {bookings.map((booking) => {
            const { date, time } = formatDateTime(booking.booking_date, booking.start_time);
            const duration = calculateDuration(booking.start_time, booking.end_time);
            const canCancel = canCancelBooking(booking);
            
            return (
              <div key={booking.id} className="col-12 col-lg-6 mb-4">
                <div className="card">
                  <div className="card-header d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">{booking.ground.name}</h5>
                    {getStatusBadge(booking.status)}
                  </div>
                  <div className="card-body">
                    <div className="row">
                      <div className="col-12 col-sm-6">
                        <p className="mb-2">
                          <strong>📍 Location:</strong><br />
                          {booking.ground.location}
                        </p>
                        <p className="mb-2">
                          <strong>📅 Date:</strong><br />
                          {date}
                        </p>
                        <p className="mb-2">
                          <strong>⏰ Time:</strong><br />
                          {time} ({duration}h)
                        </p>
                      </div>
                      <div className="col-12 col-sm-6">
                        <p className="mb-2">
                          <strong>💰 Amount:</strong><br />
                          <span className="text-success fw-bold">
                            ${parseFloat(booking.total_amount).toFixed(2)}
                          </span>
                        </p>
                        <p className="mb-2">
                          <strong>🆔 Booking ID:</strong><br />
                          #{booking.id}
                        </p>
                        <p className="mb-2">
                          <strong>📅 Booked on:</strong><br />
                          {format(parseISO(booking.created_at), 'MMM dd, yyyy')}
                        </p>
                      </div>
                    </div>
                    
                    {booking.notes && (
                      <div className="mt-3">
                        <strong>📝 Notes:</strong>
                        <p className="text-muted mb-0 mt-1">{booking.notes}</p>
                      </div>
                    )}
                  </div>
                  <div className="card-footer">
                    {canCancel && (
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleCancelBooking(booking.id)}
                        disabled={cancellingBooking === booking.id}
                      >
                        {cancellingBooking === booking.id ? (
                          <>
                            <span className="spinner spinner-sm"></span>
                            Cancelling...
                          </>
                        ) : (
                          'Cancel Booking'
                        )}
                      </button>
                    )}
                    
                    {booking.status === 'cancelled' && (
                      <small className="text-muted">
                        This booking was cancelled
                      </small>
                    )}
                    
                    {booking.status === 'completed' && (
                      <small className="text-success">
                        ✅ Completed - Hope you had a great game!
                      </small>
                    )}
                    
                    {!canCancel && booking.status === 'confirmed' && (
                      <small className="text-warning">
                        ⚠️ Cannot cancel - booking is within 2 hours
                      </small>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Booking Tips */}
      <div className="row mt-5">
        <div className="col-12">
          <div className="card bg-light">
            <div className="card-body">
              <h5 className="card-title">📋 Booking Information</h5>
              <div className="row">
                <div className="col-12 col-md-6">
                  <ul className="list-unstyled">
                    <li>✅ Cancellation allowed up to 2 hours before booking</li>
                    <li>✅ Full refund for cancellations within policy</li>
                    <li>✅ Email confirmations sent automatically</li>
                  </ul>
                </div>
                <div className="col-12 col-md-6">
                  <ul className="list-unstyled">
                    <li>✅ Arrive 10 minutes early to your booking</li>
                    <li>✅ Bring appropriate futsal footwear</li>
                    <li>✅ Contact us for any booking issues</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyBookings;
