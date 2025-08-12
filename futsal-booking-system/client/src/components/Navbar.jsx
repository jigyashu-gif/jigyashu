import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center w-100">
          <Link to="/" className="navbar-brand">
            ⚽ Futsal Booking
          </Link>

          <ul className="navbar-nav d-flex flex-row">
            {isAuthenticated ? (
              <>
                {user?.role === 'admin' && (
                  <>
                    <li className="nav-item">
                      <Link
                        to="/admin"
                        className={`nav-link ${isActive('/admin') ? 'active' : ''}`}
                      >
                        Admin Dashboard
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link
                        to="/admin/fields"
                        className={`nav-link ${isActive('/admin/fields') ? 'active' : ''}`}
                      >
                        Manage Fields
                      </Link>
                    </li>
                  </>
                )}
                <li className="nav-item">
                  <Link
                    to="/dashboard"
                    className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
                  >
                    Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    to="/grounds"
                    className={`nav-link ${isActive('/grounds') ? 'active' : ''}`}
                  >
                    Courts
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    to="/my-bookings"
                    className={`nav-link ${isActive('/my-bookings') ? 'active' : ''}`}
                  >
                    My Bookings
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    to="/profile"
                    className={`nav-link ${isActive('/profile') ? 'active' : ''}`}
                  >
                    {user?.name}
                  </Link>
                </li>
                <li className="nav-item">
                  <button
                    onClick={handleLogout}
                    className="nav-link btn btn-link text-white"
                    style={{ background: 'none', border: 'none', padding: '0.5rem 1rem' }}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link
                    to="/grounds"
                    className={`nav-link ${isActive('/grounds') ? 'active' : ''}`}
                  >
                    Courts
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    to="/about"
                    className={`nav-link ${isActive('/about') ? 'active' : ''}`}
                  >
                    About
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    to="/contact"
                    className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
                  >
                    Contact
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    to="/login"
                    className={`nav-link ${isActive('/login') ? 'active' : ''}`}
                  >
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    to="/register"
                    className={`nav-link ${isActive('/register') ? 'active' : ''}`}
                  >
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
