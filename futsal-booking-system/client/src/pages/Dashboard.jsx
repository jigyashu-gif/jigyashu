import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { bookingsAPI, analyticsAPI } from '../services/api';
import { format, parseISO } from 'date-fns';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [recentBookings, setRecentBookings] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      if (user.role === 'admin') {
        // Fetch admin dashboard stats
        const statsResponse = await analyticsAPI.getDashboardStats();
        setStats(statsResponse.data.data);
        setRecentBookings(statsResponse.data.data.recentBookings || []);
      } else {
        // Fetch user's recent bookings
        const bookingsResponse = await bookingsAPI.getUserBookings({ 
          upcoming: true 
        });
        setRecentBookings(bookingsResponse.data.data.bookings.slice(0, 5));
      }
    } catch (error) {
      toast.error('Failed to load dashboard data');
      console.error('Dashboard error:', error);
    } finally {
      setLoading(false);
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
      const dateStr = format(parseISO(date), 'MMM dd, yyyy');
      const [hour, minute] = time.split(':');
      const hourNum = parseInt(hour);
      const ampm = hourNum >= 12 ? 'PM' : 'AM';
      const displayHour = hourNum > 12 ? hourNum - 12 : hourNum === 0 ? 12 : hourNum;
      const timeStr = `${displayHour}:${minute} ${ampm}`;
      return `${dateStr} at ${timeStr}`;
    } catch (error) {
      return 'Invalid date';
    }
  };

  if (loading) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner"></div>
          <p className="mt-3">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="mb-2">
            Welcome back, {user.name}! 👋
          </h1>
          <p className="text-muted">
            {user.role === 'admin' ? 'Admin Dashboard' : 'Your Dashboard'}
          </p>
        </div>
      </div>

      {/* Admin Stats */}
      {user.role === 'admin' && stats && (
        <>
          <div className="row mb-4">
            <div className="col-12 col-md-3 mb-3">
              <div className="card text-center">
                <div className="card-body">
                  <div className="display-4 text-primary fw-bold">
                    {stats.summary.totalUsers}
                  </div>
                  <p className="mb-0">Total Users</p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-3 mb-3">
              <div className="card text-center">
                <div className="card-body">
                  <div className="display-4 text-success fw-bold">
                    {stats.summary.totalGrounds}
                  </div>
                  <p className="mb-0">Total Courts</p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-3 mb-3">
              <div className="card text-center">
                <div className="card-body">
                  <div className="display-4 text-info fw-bold">
                    {stats.summary.totalBookings}
                  </div>
                  <p className="mb-0">Total Bookings</p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-3 mb-3">
              <div className="card text-center">
                <div className="card-body">
                  <div className="display-4 text-warning fw-bold">
                    ${stats.summary.monthlyRevenue.toFixed(0)}
                  </div>
                  <p className="mb-0">Monthly Revenue</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions for Admin */}
          <div className="row mb-4">
            <div className="col-12">
              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0">Quick Actions</h5>
                </div>
                <div className="card-body">
                  <div className="row">
                    <div className="col-12 col-md-3 mb-3">
                      <Link to="/admin/grounds" className="btn btn-primary btn-block">
                        Manage Courts
                      </Link>
                    </div>
                    <div className="col-12 col-md-3 mb-3">
                      <Link to="/admin/bookings" className="btn btn-success btn-block">
                        View All Bookings
                      </Link>
                    </div>
                    <div className="col-12 col-md-3 mb-3">
                      <Link to="/admin/analytics" className="btn btn-info btn-block">
                        View Analytics
                      </Link>
                    </div>
                    <div className="col-12 col-md-3 mb-3">
                      <Link to="/grounds" className="btn btn-outline-primary btn-block">
                        Book Court
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* User Quick Actions */}
      {user.role !== 'admin' && (
        <div className="row mb-4">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Quick Actions</h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-12 col-md-4 mb-3">
                    <Link to="/grounds" className="btn btn-primary btn-lg btn-block">
                      🏟️ Book a Court
                    </Link>
                  </div>
                  <div className="col-12 col-md-4 mb-3">
                    <Link to="/my-bookings" className="btn btn-success btn-lg btn-block">
                      📋 My Bookings
                    </Link>
                  </div>
                  <div className="col-12 col-md-4 mb-3">
                    <Link to="/profile" className="btn btn-outline-primary btn-lg btn-block">
                      👤 My Profile
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent Bookings */}
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">
                {user.role === 'admin' ? 'Recent Bookings' : 'Your Upcoming Bookings'}
              </h5>
              <Link 
                to={user.role === 'admin' ? '/admin/bookings' : '/my-bookings'} 
                className="btn btn-sm btn-outline-primary"
              >
                View All
              </Link>
            </div>
            <div className="card-body">
              {recentBookings.length === 0 ? (
                <div className="text-center py-4">
                  <div className="display-4 text-muted mb-3">📅</div>
                  <h5 className="text-muted">No bookings found</h5>
                  <p className="text-muted mb-3">
                    {user.role === 'admin' 
                      ? 'No recent bookings in the system.' 
                      : 'You don\'t have any upcoming bookings.'
                    }
                  </p>
                  {user.role !== 'admin' && (
                    <Link to="/grounds" className="btn btn-primary">
                      Book Your First Court
                    </Link>
                  )}
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Court</th>
                        {user.role === 'admin' && <th>User</th>}
                        <th>Date & Time</th>
                        <th>Amount</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentBookings.map((booking) => (
                        <tr key={booking.id}>
                          <td>
                            <strong>{booking.ground.name}</strong>
                            <br />
                            <small className="text-muted">
                              {booking.ground.location}
                            </small>
                          </td>
                          {user.role === 'admin' && (
                            <td>
                              <strong>{booking.user.name}</strong>
                              <br />
                              <small className="text-muted">
                                {booking.user.email}
                              </small>
                            </td>
                          )}
                          <td>
                            {formatDateTime(booking.booking_date, booking.start_time)}
                            <br />
                            <small className="text-muted">
                              Duration: {booking.end_time ? 
                                Math.ceil((new Date(`2000-01-01T${booking.end_time}`) - 
                                         new Date(`2000-01-01T${booking.start_time}`)) / (1000 * 60 * 60)) 
                                : 1}h
                            </small>
                          </td>
                          <td className="fw-bold text-success">
                            ${parseFloat(booking.total_amount).toFixed(2)}
                          </td>
                          <td>
                            {getStatusBadge(booking.status)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tips for Users */}
      {user.role !== 'admin' && (
        <div className="row mt-4">
          <div className="col-12">
            <div className="card bg-light">
              <div className="card-body">
                <h5 className="card-title">💡 Pro Tips</h5>
                <div className="row">
                  <div className="col-12 col-md-6">
                    <ul className="list-unstyled">
                      <li>✅ Book early to secure your preferred time slot</li>
                      <li>✅ Arrive 10 minutes before your booking time</li>
                      <li>✅ Bring appropriate futsal shoes</li>
                    </ul>
                  </div>
                  <div className="col-12 col-md-6">
                    <ul className="list-unstyled">
                      <li>✅ Cancel at least 2 hours before for full refund</li>
                      <li>✅ Check your email for booking confirmations</li>
                      <li>✅ Contact us for group bookings</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Admin Analytics Preview */}
      {user.role === 'admin' && stats && stats.peakHours.length > 0 && (
        <div className="row mt-4">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Peak Hours This Month</h5>
              </div>
              <div className="card-body">
                <div className="row">
                  {stats.peakHours.slice(0, 5).map((hour, index) => (
                    <div key={hour.hour} className="col text-center">
                      <div className="h4 text-primary">{hour.hour}</div>
                      <small className="text-muted">{hour.count} bookings</small>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
