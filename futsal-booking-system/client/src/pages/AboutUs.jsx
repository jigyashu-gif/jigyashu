import React from 'react';
import { useNavigate } from 'react-router-dom';

const AboutUs = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: '🎯',
      title: 'Mission-Driven',
      description: 'To revolutionize futsal court booking by providing seamless, technology-driven solutions that connect players with premier facilities.'
    },
    {
      icon: '⚡',
      title: 'Real-Time Booking',
      description: 'Advanced real-time availability tracking ensures you never miss out on your preferred time slots and courts.'
    },
    {
      icon: '🛡️',
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with 99.9% uptime guarantee. Your data and bookings are always protected.'
    },
    {
      icon: '📱',
      title: 'Mobile-First',
      description: 'Responsive design optimized for all devices. Book courts on-the-go with our intuitive mobile interface.'
    },
    {
      icon: '💎',
      title: 'Premium Experience',
      description: 'Curated selection of top-tier futsal facilities with comprehensive amenities and professional maintenance.'
    },
    {
      icon: '🤝',
      title: '24/7 Support',
      description: 'Dedicated customer success team available around the clock to ensure your booking experience is flawless.'
    }
  ];

  const stats = [
    { number: '50+', label: 'Partner Courts' },
    { number: '10K+', label: 'Happy Players' },
    { number: '25K+', label: 'Bookings Completed' },
    { number: '4.9★', label: 'Customer Rating' }
  ];

  const team = [
    {
      name: 'David Martinez',
      role: 'Chief Executive Officer',
      image: '👨‍💼',
      description: 'Former professional futsal player with 15+ years in sports management.'
    },
    {
      name: 'Sarah Chen',
      role: 'Chief Technology Officer',
      image: '👩‍💻',
      description: 'Tech innovator with expertise in real-time systems and mobile applications.'
    },
    {
      name: 'Michael Rodriguez',
      role: 'Head of Operations',
      image: '👨‍🏭',
      description: 'Operations specialist ensuring seamless facility partnerships and quality.'
    },
    {
      name: 'Lisa Thompson',
      role: 'Customer Success Director',
      image: '👩‍💼',
      description: 'Customer experience expert dedicated to player satisfaction and retention.'
    }
  ];

  return (
    <div className="about-us-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Revolutionizing Futsal
                <span className="text-gradient"> Court Booking</span>
              </h1>
              <p className="hero-description">
                We're the leading platform connecting futsal enthusiasts with premium court facilities. 
                Our technology-driven approach ensures seamless bookings, real-time availability, 
                and an unparalleled user experience.
              </p>
              <div className="hero-stats">
                {stats.map((stat, index) => (
                  <div key={index} className="stat-item">
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hero-image">
              <div className="hero-image-placeholder">
                <div className="futsal-icon">⚽</div>
                <div className="court-lines"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Purpose</h2>
            <p>Driven by passion, guided by innovation</p>
          </div>
          <div className="mission-vision-grid">
            <div className="mission-card">
              <div className="card-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                To democratize access to premium futsal facilities by creating the most 
                intuitive, reliable, and comprehensive booking platform in the industry. 
                We believe every player deserves access to quality courts and exceptional service.
              </p>
            </div>
            <div className="vision-card">
              <div className="card-icon">🚀</div>
              <h3>Our Vision</h3>
              <p>
                To become the global standard for sports facility booking, expanding beyond 
                futsal to revolutionize how athletes connect with venues worldwide. 
                We envision a future where booking sports facilities is as simple as ordering coffee.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose FutsalBook</h2>
            <p>Industry-leading features designed for the modern player</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <div className="section-header">
            <h2>Meet Our Team</h2>
            <p>Passionate professionals dedicated to your success</p>
          </div>
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-avatar">{member.image}</div>
                <h3>{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p className="team-description">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Experience the Difference?</h2>
            <p>Join thousands of players who trust FutsalBook for their court reservations</p>
            <div className="cta-buttons">
              <button 
                className="btn btn-primary btn-lg"
                onClick={() => navigate('/register')}
              >
                Start Booking Today
              </button>
              <button 
                className="btn btn-outline btn-lg"
                onClick={() => navigate('/contact')}
              >
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .about-us-page {
          min-height: 100vh;
        }

        .hero-section {
          padding: 6rem 0;
          background: var(--gradient-hero);
          color: white;
          position: relative;
          overflow: hidden;
        }

        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="%23ffffff" fill-opacity="0.05"><circle cx="30" cy="30" r="4"/></g></svg>');
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .hero-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1.5rem;
        }

        .text-gradient {
          background: linear-gradient(135deg, #48bb78, #38a169);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-description {
          font-size: 1.25rem;
          line-height: 1.6;
          opacity: 0.9;
          margin-bottom: 3rem;
        }

        .hero-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
        }

        .stat-item {
          text-align: center;
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 800;
          color: #48bb78;
          line-height: 1;
        }

        .stat-label {
          font-size: 0.9rem;
          opacity: 0.8;
          margin-top: 0.5rem;
        }

        .hero-image-placeholder {
          position: relative;
          width: 100%;
          height: 400px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .futsal-icon {
          font-size: 6rem;
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-20px); }
          60% { transform: translateY(-10px); }
        }

        .mission-vision-section,
        .features-section,
        .team-section {
          padding: 6rem 0;
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-header h2 {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: var(--dark-color);
        }

        .section-header p {
          font-size: 1.25rem;
          color: var(--text-muted);
        }

        .mission-vision-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 3rem;
        }

        .mission-card,
        .vision-card {
          background: var(--gradient-card);
          border-radius: var(--border-radius-lg);
          padding: 3rem;
          box-shadow: var(--shadow-lg);
          text-align: center;
          border: 1px solid var(--border-color);
        }

        .card-icon {
          font-size: 4rem;
          margin-bottom: 1.5rem;
        }

        .mission-card h3,
        .vision-card h3 {
          font-size: 1.75rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          color: var(--dark-color);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .feature-card {
          background: white;
          border-radius: var(--border-radius-lg);
          padding: 2.5rem 2rem;
          box-shadow: var(--shadow);
          text-align: center;
          transition: var(--transition);
          border: 1px solid var(--border-color);
        }

        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
        }

        .feature-icon {
          font-size: 3rem;
          margin-bottom: 1.5rem;
        }

        .feature-card h3 {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 1rem;
          color: var(--dark-color);
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
        }

        .team-card {
          background: white;
          border-radius: var(--border-radius-lg);
          padding: 2rem;
          box-shadow: var(--shadow);
          text-align: center;
          transition: var(--transition);
          border: 1px solid var(--border-color);
        }

        .team-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
        }

        .team-avatar {
          font-size: 4rem;
          margin-bottom: 1.5rem;
        }

        .team-card h3 {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: var(--dark-color);
        }

        .team-role {
          color: var(--primary-color);
          font-weight: 500;
          margin-bottom: 1rem;
        }

        .team-description {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.5;
        }

        .cta-section {
          padding: 6rem 0;
          background: var(--gradient-primary);
          color: white;
          text-align: center;
        }

        .cta-content h2 {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .cta-content p {
          font-size: 1.25rem;
          margin-bottom: 3rem;
          opacity: 0.9;
        }

        .cta-buttons {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
        }

        @media (max-width: 768px) {
          .hero-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .hero-stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .mission-vision-grid {
            grid-template-columns: 1fr;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .team-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .cta-buttons {
            flex-direction: column;
          }
        }

        @media (max-width: 480px) {
          .team-grid {
            grid-template-columns: 1fr;
          }

          .hero-stats {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default AboutUs;
