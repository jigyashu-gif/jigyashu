import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useState, useEffect } from 'react';

const Home = () => {
  const { isAuthenticated, user } = useAuth();
  const [stats, setStats] = useState({
    totalBookings: 0,
    activeCourts: 0,
    happyCustomers: 0,
    rating: 0
  });

  useEffect(() => {
    // Animate counters
    const animateCounter = (target, key) => {
      let current = 0;
      const increment = target / 100;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        setStats(prev => ({ ...prev, [key]: Math.floor(current) }));
      }, 20);
    };

    animateCounter(25000, 'totalBookings');
    animateCounter(50, 'activeCourts');
    animateCounter(10000, 'happyCustomers');
    animateCounter(4.9, 'rating');
  }, []);

  const features = [
    {
      icon: '🏟️',
      title: 'Premium Courts',
      description: 'Professional-grade futsal courts with FIFA-approved artificial turf and advanced LED lighting systems.',
      highlights: ['FIFA-approved turf', 'LED lighting', 'Climate controlled']
    },
    {
      icon: '⚡',
      title: 'Smart Booking',
      description: 'AI-powered booking system with real-time availability and intelligent recommendations.',
      highlights: ['Real-time availability', 'Smart recommendations', 'Mobile optimized']
    },
    {
      icon: '🛡️',
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with 256-bit encryption and 99.9% uptime guarantee.',
      highlights: ['256-bit encryption', 'PCI DSS compliant', 'Instant confirmation']
    }
  ];

  const testimonials = [
    {
      name: 'Carlos Rodriguez',
      role: 'Team Captain',
      image: '👨‍💼',
      rating: 5,
      comment: 'Outstanding facilities and seamless booking experience. The court quality is exceptional!'
    },
    {
      name: 'Maria Santos',
      role: 'Professional Player',
      image: '👩‍💼', 
      rating: 5,
      comment: 'FutsalBook has revolutionized how I book training sessions. Highly recommended!'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section style={{
        padding: '6rem 0',
        background: 'var(--gradient-hero)',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: '800',
            marginBottom: '1.5rem'
          }}>
            Premium Futsal Courts
            <span style={{
              background: 'linear-gradient(135deg, #48bb78, #38a169)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}> At Your Fingertips</span>
          </h1>
          <p style={{
            fontSize: '1.25rem',
            opacity: '0.9',
            marginBottom: '3rem',
            maxWidth: '800px',
            margin: '0 auto 3rem'
          }}>
            Experience the future of futsal court booking with our state-of-the-art platform. 
            Book premium courts instantly and join a thriving community of futsal enthusiasts.
          </p>
          
          {/* Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: '2rem',
            maxWidth: '600px',
            margin: '0 auto 3rem',
            padding: '2rem',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: 'var(--border-radius-lg)',
            backdropFilter: 'blur(20px)'
          }}>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: '#48bb78' }}>
                {stats.totalBookings.toLocaleString()}+
              </div>
              <div style={{ fontSize: '0.85rem', opacity: '0.8' }}>Total Bookings</div>
            </div>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: '#48bb78' }}>
                {stats.activeCourts}+
              </div>
              <div style={{ fontSize: '0.85rem', opacity: '0.8' }}>Active Courts</div>
            </div>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: '#48bb78' }}>
                {stats.happyCustomers.toLocaleString()}+
              </div>
              <div style={{ fontSize: '0.85rem', opacity: '0.8' }}>Happy Players</div>
            </div>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: '#48bb78' }}>
                {stats.rating}★
              </div>
              <div style={{ fontSize: '0.85rem', opacity: '0.8' }}>Average Rating</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {!isAuthenticated ? (
              <>
                <Link to="/register" className="btn btn-primary btn-lg">
                  Start Booking Today
                </Link>
                <Link to="/grounds" className="btn btn-outline btn-lg">
                  Explore Courts
                </Link>
              </>
            ) : (
              <>
                <Link to="/dashboard" className="btn btn-primary btn-lg">
                  My Dashboard
                </Link>
                <Link to="/grounds" className="btn btn-outline btn-lg">
                  Book Now
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '8rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1rem', color: 'var(--dark-color)' }}>
              Why Choose FutsalBook?
            </h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>
              Industry-leading platform with cutting-edge technology and premium facilities
            </p>
          </div>
          
          <div className="card-grid">
            {features.map((feature, index) => (
              <div key={index} className="card">
                <div style={{ fontSize: '4rem', textAlign: 'center', marginBottom: '1.5rem' }}>
                  {feature.icon}
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem', textAlign: 'center' }}>
                  {feature.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', textAlign: 'center', marginBottom: '1.5rem' }}>
                  {feature.description}
                </p>
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  justifyContent: 'center'
                }}>
                  {feature.highlights.map((highlight, idx) => (
                    <span key={idx} style={{
                      background: 'var(--gray-100)',
                      color: 'var(--text-color)',
                      padding: '0.25rem 0.75rem',
                      borderRadius: 'var(--border-radius-full)',
                      fontSize: '0.8rem',
                      fontWeight: '500'
                    }}>
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '8rem 0', background: 'var(--gray-50)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1rem', color: 'var(--dark-color)' }}>
              What Our Players Say
            </h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>
              Join thousands of satisfied players who trust FutsalBook
            </p>
          </div>
          
          <div className="card-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ fontSize: '3rem' }}>{testimonial.image}</div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                      {testimonial.name}
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                      {testimonial.role}
                    </p>
                    <div style={{ display: 'flex', gap: '0.1rem' }}>
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i}>⭐</span>
                      ))}
                    </div>
                  </div>
                </div>
                <blockquote style={{
                  fontStyle: 'italic',
                  color: 'var(--text-muted)',
                  lineHeight: '1.6',
                  margin: 0
                }}>
                  "{testimonial.comment}"
                </blockquote>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '6rem 0',
        background: 'var(--gradient-primary)',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <h2 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '1rem' }}>
            Ready to Experience Premium Futsal?
          </h2>
          <p style={{
            fontSize: '1.25rem',
            opacity: '0.9',
            marginBottom: '3rem',
            maxWidth: '600px',
            margin: '0 auto 3rem'
          }}>
            Join thousands of players who have chosen FutsalBook for their court reservations
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {!isAuthenticated ? (
              <>
                <Link to="/register" className="btn btn-primary btn-lg">
                  Create Free Account
                </Link>
                <Link to="/about" className="btn btn-outline btn-lg">
                  Learn More
                </Link>
              </>
            ) : (
              <>
                <Link to="/grounds" className="btn btn-primary btn-lg">
                  Book Your Next Game
                </Link>
                <Link to="/dashboard" className="btn btn-outline btn-lg">
                  View Dashboard
                </Link>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
