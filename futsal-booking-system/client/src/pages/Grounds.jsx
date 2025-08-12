import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { groundsAPI } from '../services/api';
import toast from 'react-hot-toast';

const Grounds = () => {
  const [grounds, setGrounds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    fetchGrounds();
  }, [searchTerm, statusFilter]);

  const fetchGrounds = async () => {
    try {
      setLoading(true);
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (statusFilter) params.status = statusFilter;

      const response = await groundsAPI.getAll(params);
      setGrounds(response.data.data.grounds);
    } catch (error) {
      toast.error('Failed to fetch grounds');
      console.error('Error fetching grounds:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      available: { class: 'badge-success', text: 'Available' },
      unavailable: { class: 'badge-danger', text: 'Unavailable' },
      maintenance: { class: 'badge-warning', text: 'Maintenance' }
    };
    
    const config = statusConfig[status] || statusConfig.unavailable;
    return <span className={`badge ${config.class}`}>{config.text}</span>;
  };

  if (loading) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner"></div>
          <p className="mt-3">Loading courts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="mb-4">Futsal Courts</h1>
          
          {/* Filters */}
          <div className="row mb-4">
            <div className="col-12 col-md-6">
              <div className="form-group">
                <label htmlFor="search" className="form-label">
                  Search Courts
                </label>
                <input
                  type="text"
                  id="search"
                  className="form-control"
                  placeholder="Search by name or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-12 col-md-6">
              <div className="form-group">
                <label htmlFor="status" className="form-label">
                  Filter by Status
                </label>
                <select
                  id="status"
                  className="form-control form-select"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="">All Statuses</option>
                  <option value="available">Available</option>
                  <option value="unavailable">Unavailable</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="row mb-3">
        <div className="col-12">
          <p className="text-muted">
            {grounds.length} court{grounds.length !== 1 ? 's' : ''} found
          </p>
        </div>
      </div>

      {/* Courts Grid */}
      <div className="row">
        {grounds.length === 0 ? (
          <div className="col-12">
            <div className="card">
              <div className="card-body text-center py-5">
                <div className="display-4 text-muted mb-3">🏟️</div>
                <h4 className="text-muted">No courts found</h4>
                <p className="text-muted">
                  Try adjusting your search criteria or check back later.
                </p>
              </div>
            </div>
          </div>
        ) : (
          grounds.map((ground) => (
            <div key={ground.id} className="col-12 col-md-6 col-lg-4 mb-4">
              <div className="card h-100">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">{ground.name}</h5>
                  {getStatusBadge(ground.status)}
                </div>
                <div className="card-body">
                  <p className="card-text">
                    <strong>📍 Location:</strong> {ground.location}
                  </p>
                  
                  {ground.description && (
                    <p className="card-text text-muted">
                      {ground.description}
                    </p>
                  )}
                  
                  <p className="card-text">
                    <strong>💰 Rate:</strong> ${ground.hourly_rate}/hour
                  </p>
                </div>
                <div className="card-footer">
                  {ground.status === 'available' ? (
                    <Link
                      to={`/book/${ground.id}`}
                      className="btn btn-primary btn-block"
                    >
                      Book Now
                    </Link>
                  ) : (
                    <button className="btn btn-secondary btn-block" disabled>
                      Not Available
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Info Section */}
      {grounds.length > 0 && (
        <div className="row mt-5">
          <div className="col-12">
            <div className="card bg-light">
              <div className="card-body">
                <h5 className="card-title">Booking Information</h5>
                <div className="row">
                  <div className="col-12 col-md-6">
                    <ul className="list-unstyled">
                      <li>✅ Operating Hours: 6:00 AM - 11:00 PM</li>
                      <li>✅ Minimum booking: 1 hour</li>
                      <li>✅ Maximum booking: 4 hours</li>
                    </ul>
                  </div>
                  <div className="col-12 col-md-6">
                    <ul className="list-unstyled">
                      <li>✅ Instant confirmation</li>
                      <li>✅ Email notifications</li>
                      <li>✅ Easy cancellation</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Grounds;
