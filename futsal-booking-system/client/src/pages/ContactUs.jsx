import React, { useState } from 'react';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    category: 'general'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        category: 'general'
      });
      
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: '📍',
      title: 'Visit Our Office',
      details: [
        'FutsalBook Headquarters',
        '123 Sports Complex Drive',
        'Metro City, MC 12345',
        'United States'
      ]
    },
    {
      icon: '📞',
      title: 'Call Us',
      details: [
        'Main: +1 (555) 123-4567',
        'Support: +1 (555) 123-4568',
        'Emergency: +1 (555) 123-4569',
        'Available 24/7'
      ]
    },
    {
      icon: '✉️',
      title: 'Email Us',
      details: [
        'info@futsalbook.com',
        'support@futsalbook.com',
        'partnerships@futsalbook.com',
        'careers@futsalbook.com'
      ]
    },
    {
      icon: '⏰',
      title: 'Business Hours',
      details: [
        'Monday - Friday: 8:00 AM - 8:00 PM',
        'Saturday: 9:00 AM - 6:00 PM',
        'Sunday: 10:00 AM - 4:00 PM',
        'Support: 24/7 Online'
      ]
    }
  ];

  const faqs = [
    {
      question: 'How do I cancel or modify my booking?',
      answer: 'You can easily cancel or modify your booking through your dashboard up to 2 hours before your scheduled time. For same-day changes, please call our support team.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and digital wallets. All payments are processed securely through our encrypted payment system.'
    },
    {
      question: 'Do you offer group discounts?',
      answer: 'Yes! We offer special rates for regular bookings, corporate events, and tournaments. Contact our sales team for customized pricing packages.'
    },
    {
      question: 'What happens if the court is unavailable?',
      answer: 'In the rare event of court unavailability, we\'ll immediately notify you and offer alternative time slots or a full refund. We guarantee 99.9% booking reliability.'
    }
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Get in Touch</h1>
            <p>
              Have questions about our services? Need assistance with your booking? 
              Our dedicated team is here to help you every step of the way.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="contact-main">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-section">
              <h2>Send Us a Message</h2>
              <p className="form-description">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>

              {submitStatus === 'success' && (
                <div className="alert alert-success">
                  <strong>Message sent successfully!</strong> We'll get back to you within 24 hours.
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="form-control"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-control"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="form-control"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="category" className="form-label">Inquiry Type *</label>
                    <select
                      id="category"
                      name="category"
                      className="form-control form-select"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="general">General Inquiry</option>
                      <option value="booking">Booking Support</option>
                      <option value="technical">Technical Issue</option>
                      <option value="partnership">Partnership</option>
                      <option value="feedback">Feedback</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="form-control"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    placeholder="Brief description of your inquiry"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-control"
                    rows="6"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    placeholder="Please provide detailed information about your inquiry..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary btn-lg w-100"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner spinner-sm"></span>
                      Sending Message...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="contact-info-section">
              <h2>Contact Information</h2>
              <p className="contact-description">
                Multiple ways to reach us. Choose what's most convenient for you.
              </p>

              <div className="contact-info-grid">
                {contactInfo.map((info, index) => (
                  <div key={index} className="contact-info-card">
                    <div className="info-icon">{info.icon}</div>
                    <h3>{info.title}</h3>
                    <div className="info-details">
                      {info.details.map((detail, idx) => (
                        <p key={idx}>{detail}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Media */}
              <div className="social-section">
                <h3>Follow Us</h3>
                <div className="social-links">
                  <a href="#" className="social-link">📘 Facebook</a>
                  <a href="#" className="social-link">📷 Instagram</a>
                  <a href="#" className="social-link">🐦 Twitter</a>
                  <a href="#" className="social-link">💼 LinkedIn</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p>Quick answers to common questions</p>
          </div>
          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-card">
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        .contact-page {
          min-height: 100vh;
        }

        .contact-hero {
          padding: 4rem 0;
          background: var(--gradient-primary);
          color: white;
          text-align: center;
        }

        .hero-content h1 {
          font-size: 3rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .hero-content p {
          font-size: 1.25rem;
          opacity: 0.9;
          max-width: 600px;
          margin: 0 auto;
        }

        .contact-main {
          padding: 6rem 0;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 4rem;
        }

        .contact-form-section h2 {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: var(--dark-color);
        }

        .form-description {
          color: var(--text-muted);
          margin-bottom: 2rem;
        }

        .contact-form {
          background: white;
          border-radius: var(--border-radius-lg);
          padding: 2.5rem;
          box-shadow: var(--shadow-lg);
          border: 1px solid var(--border-color);
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .contact-info-section h2 {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: var(--dark-color);
        }

        .contact-description {
          color: var(--text-muted);
          margin-bottom: 2rem;
        }

        .contact-info-grid {
          display: grid;
          gap: 2rem;
        }

        .contact-info-card {
          background: white;
          border-radius: var(--border-radius-lg);
          padding: 2rem;
          box-shadow: var(--shadow);
          border: 1px solid var(--border-color);
          transition: var(--transition);
        }

        .contact-info-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .info-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .contact-info-card h3 {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 1rem;
          color: var(--dark-color);
        }

        .info-details p {
          margin-bottom: 0.5rem;
          color: var(--text-muted);
          font-size: 0.95rem;
        }

        .social-section {
          margin-top: 3rem;
          padding-top: 2rem;
          border-top: 1px solid var(--border-color);
        }

        .social-section h3 {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 1rem;
          color: var(--dark-color);
        }

        .social-links {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .social-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          background: var(--gray-100);
          border-radius: var(--border-radius);
          text-decoration: none;
          color: var(--text-color);
          font-weight: 500;
          transition: var(--transition);
        }

        .social-link:hover {
          background: var(--primary-color);
          color: white;
          transform: translateY(-2px);
        }

        .faq-section {
          padding: 6rem 0;
          background: var(--gray-50);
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

        .faq-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        .faq-card {
          background: white;
          border-radius: var(--border-radius-lg);
          padding: 2rem;
          box-shadow: var(--shadow);
          border: 1px solid var(--border-color);
        }

        .faq-card h3 {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 1rem;
          color: var(--dark-color);
        }

        .faq-card p {
          color: var(--text-muted);
          line-height: 1.6;
        }

        @media (max-width: 968px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .form-row {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .hero-content h1 {
            font-size: 2rem;
          }

          .contact-form {
            padding: 1.5rem;
          }

          .faq-grid {
            grid-template-columns: 1fr;
          }

          .social-links {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
};

export default ContactUs;
