import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await updateProfile(formData);
      
      if (result.success) {
        toast.success('Profile updated successfully!');
        setIsEditing(false);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || ''
    });
    setIsEditing(false);
  };

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      return 'Unknown';
    }
  };

  if (!user) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner"></div>
          <p className="mt-3">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h2 className="mb-0">My Profile</h2>
              {!isEditing && (
                <button
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Profile
                </button>
              )}
            </div>
            <div className="card-body">
              {!isEditing ? (
                // View Mode
                <div>
                  <div className="text-center mb-4">
                    <div className="display-1 text-primary">👤</div>
                    <h4 className="mt-2">{user.name}</h4>
                    <span className={`badge ${user.role === 'admin' ? 'badge-danger' : 'badge-primary'}`}>
                      {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                    </span>
                  </div>

                  <div className="row">
                    <div className="col-12">
                      <div className="mb-3">
                        <label className="form-label fw-bold">Full Name</label>
                        <p className="form-control-plaintext">{user.name}</p>
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-bold">Email Address</label>
                        <p className="form-control-plaintext">{user.email}</p>
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-bold">Account Type</label>
                        <p className="form-control-plaintext">
                          {user.role === 'admin' ? '🔧 Administrator' : '👤 Regular User'}
                        </p>
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-bold">Member Since</label>
                        <p className="form-control-plaintext">
                          {formatDate(user.created_at)}
                        </p>
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-bold">Last Updated</label>
                        <p className="form-control-plaintext">
                          {formatDate(user.updated_at)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                // Edit Mode
                <form onSubmit={handleSubmit}>
                  <div className="form-group mb-3">
                    <label htmlFor="name" className="form-label">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="form-control"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      disabled={loading}
                      minLength="2"
                      maxLength="100"
                    />
                  </div>

                  <div className="form-group mb-4">
                    <label htmlFor="email" className="form-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-control"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={loading}
                    />
                  </div>

                  <div className="d-flex gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner"></span>
                          Saving...
                        </>
                      ) : (
                        'Save Changes'
                      )}
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={handleCancel}
                      disabled={loading}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Account Statistics */}
          <div className="card mt-4">
            <div className="card-header">
              <h5 className="mb-0">Account Statistics</h5>
            </div>
            <div className="card-body">
              <div className="row text-center">
                <div className="col-4">
                  <div className="h4 text-primary">---</div>
                  <small className="text-muted">Total Bookings</small>
                </div>
                <div className="col-4">
                  <div className="h4 text-success">---</div>
                  <small className="text-muted">Amount Spent</small>
                </div>
                <div className="col-4">
                  <div className="h4 text-info">---</div>
                  <small className="text-muted">Favorite Court</small>
                </div>
              </div>
              <div className="text-center mt-3">
                <small className="text-muted">
                  Statistics will be available in a future update
                </small>
              </div>
            </div>
          </div>

          {/* Security Section */}
          <div className="card mt-4">
            <div className="card-header">
              <h5 className="mb-0">🔐 Account Security</h5>
            </div>
            <div className="card-body">
              <p className="text-muted mb-3">
                Keep your account secure by following these best practices:
              </p>
              <ul className="list-unstyled">
                <li className="mb-2">✅ Use a strong, unique password</li>
                <li className="mb-2">✅ Keep your email address up to date</li>
                <li className="mb-2">✅ Log out when using shared devices</li>
                <li className="mb-2">✅ Contact support if you notice suspicious activity</li>
              </ul>
              
              <div className="alert alert-info mt-3">
                <small>
                  <strong>Note:</strong> Password change functionality will be available in a future update.
                  If you need to change your password, please contact support.
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
