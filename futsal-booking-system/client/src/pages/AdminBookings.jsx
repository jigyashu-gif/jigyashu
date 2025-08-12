import React, { useEffect, useState } from 'react';
import api from '../services/api';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await api.get('/bookings/admin/all');
      setBookings(res.data.data.bookings);
      setError(null);
    } catch (err) {
      setError('Failed to fetch bookings');
    }
    setLoading(false);
  };

  const handleStatus = async (id, status) => {
    try {
      await api.put(`/bookings/admin/${id}/status`, { status });
      setBookings(bookings.map(b => b.id === id ? { ...b, status } : b));
    } catch (err) {
      alert('Failed to update booking status');
    }
  };

  return (
    <div className="container" style={{ padding: '3rem 0' }}>
      <h1>All Bookings</h1>
      {loading ? <p>Loading...</p> : error ? <p style={{ color: 'red' }}>{error}</p> : (
        <table className="table table-striped" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Field</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(booking => (
              <tr key={booking.id}>
                <td>{booking.id}</td>
                <td>{booking.user?.name}</td>
                <td>{booking.ground?.name}</td>
                <td>{booking.date}</td>
                <td>{booking.time}</td>
                <td>{booking.status}</td>
                <td>
                  {booking.status === 'pending' && (
                    <>
                      <button className="btn btn-success btn-sm me-2" onClick={() => handleStatus(booking.id, 'confirmed')}>Confirm</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleStatus(booking.id, 'denied')}>Deny</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminBookings;
